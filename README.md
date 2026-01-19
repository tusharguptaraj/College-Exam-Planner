# College Exam Seat Planner

Simple full-stack app to manage classrooms and allocate exam seats using minimum rooms while preferring lower floors. 

## Features

* Add Classroom (roomId, capacity, floorNo, nearWashroom)
* View All Classrooms
* Allocate Exam Seats (greedy allocation)
* Shows: **Not enough seats available** if capacity is insufficient

## Tech Stack

* Frontend: React + Vite
* Backend: Node.js + Express

## Run Locally

### Backend

```bash
cd backend
npm install
npm start
```

Runs at: `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs at: `http://localhost:5173`

