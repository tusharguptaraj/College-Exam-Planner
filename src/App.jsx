import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";


export default function App() {
  const [rooms, setRooms] = useState([]);
  const [result, setResult] = useState(null);
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    roomId: "",
    capacity: "",
    floorNo: "",
    nearWashroom: false,
  });

  const [totalStudents, setTotalStudents] = useState("");

  const loadRooms = async () => {
    const res = await fetch(`${API}/rooms`);
    const data = await res.json();
    setRooms(data);
  };
   useEffect(() => {
    loadRooms();
  }, []);


  const addRoom = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await fetch(`${API}/rooms`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.message || "Error adding room");
        return;
      }

      setMsg("Classroom added ✅");
      setForm({ roomId: "", capacity: "", floorNo: "", nearWashroom: false });
      loadRooms();
    } catch {
      setMsg("Backend not reachable");
    }
  };

  const allocate = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await fetch(`${API}/allocate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ totalStudents }),
      });

      const data = await res.json();
      setResult(data);
    } catch {
      setMsg("Backend not reachable");
    }
  };

  return (
    <div className="page">
      <div className="header card">
        <h1 className="title">COLLEGE EXAM SEAT PLANNER</h1>
        
      </div>
      {msg && (
        <div className="card msg">
          {msg}
        </div>
      )}
      <div className="layout">
        <div className="col">
          <div className="card">
            <h3 className="sectionTitle">Add Classroom</h3>

            <form className="form" onSubmit={addRoom}>
              <div className="row">
                <div className="field">
                  <label>Room ID</label>
                  <input
                    placeholder="Room ID"
                    value={form.roomId}
                    onChange={(e) => setForm({ ...form, roomId: e.target.value })}
                    required
                  />
                </div>

                <div className="field">
                  <label>Capacity</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Total Seat"
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="field">
                  <label>Floor No</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Floor"
                    value={form.floorNo}
                    onChange={(e) => setForm({ ...form, floorNo: e.target.value })}
                    required
                  />
                </div>

                <div className="field">
                  <label>Near Washroom</label>
                    <div className="yesNoWrap">
                    <button type="button"className={form.nearWashroom ? "ynBtn active" : "ynBtn"}
                    onClick={() => setForm({ ...form, nearWashroom: true })}>
                      Yes
                    </button>
                    <button
                      type="button"
                      className={!form.nearWashroom ? "ynBtn active" : "ynBtn"}
                      onClick={() => setForm({ ...form, nearWashroom: false })}>
                      No
                    </button>
                    </div>
                </div>

              </div>

              <button className="btn" type="submit">
                Add
              </button>
            </form>
          </div>

          <div className="card">
            <h3 className="sectionTitle">Allocate Exam Seats</h3>

            <form className="allocateRow" onSubmit={allocate}>
              <input
                type="number"
                min="1"
                placeholder="Total Students (e.g. 120)"
                value={totalStudents}
                onChange={(e) => setTotalStudents(e.target.value)}
                required
              />
              <button className="btn" type="submit">
                Allocate
              </button>
            </form>
          </div>
        </div>
        <div className="col">
          <div className="card">
            <h3 className="sectionTitle">All Classrooms</h3>

            {rooms.length === 0 ? (
              <p className="muted">No classrooms added yet.</p>
            ) : (
              
                <table className="table">
                  <thead>
                    <tr>
                      <th>Room</th>
                      <th>Capacity</th>
                      <th>Floor</th>
                      <th>Washroom</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rooms.map((r) => (
                      <tr key={r.roomId}>
                        <td className="mono">{r.roomId}</td>
                        <td>{r.capacity}</td>
                        <td>{r.floorNo}</td>
                        <td>{r.nearWashroom ? "Yes" : "No"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            
            )}
          </div>

          <div className="card">
            <h3 className="sectionTitle">Output Panel</h3>

            {!result ? (
              <p className="muted">No allocation yet.</p>
            ) : result.ok === false ? (
              <div className="error">{result.message}</div>
            ) : (
              <>
                <p style={{ marginTop: 0 }}>
                  Total Students: <b>{result.totalStudents}</b>
                </p>

                <div className="tableWrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Room</th>
                        <th>Floor</th>
                        <th>Capacity</th>
                        <th>Allocated</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.allocated.map((r) => (
                        <tr key={r.roomId}>
                          <td className="mono">{r.roomId}</td>
                          <td>{r.floorNo}</td>
                          <td>{r.capacity}</td>
                          <td><b>{r.studentsAllocated}</b></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
