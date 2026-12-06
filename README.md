# Web Project Assignment
This is a UH Sugar Land Student Center Web App designed to provide students with an accessible and convenient platform to access important campus information, explore available services, and submit requests online.

## How to Install and Run the Project
In VS code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:
```bash
npm init -y
npm install express path
node backend/app.js

```
Open http://localhost:8080  in a browser and test the interactive web app.

## How to Use the Project
booking page checks availability as room, date, and time are selected, then
submits requests to the backend for final validation.

## Room booking API

- `GET /api/availability?room=1&eventDate=2026-12-07&startTime=09:00&endTime=10:00`
  checks the schedule and detects conflicts.
- `POST /api/bookings` validates the request and accepts or declines it.

The backend enforces weekday hours of 7:30 a.m.-9:00 p.m., Saturday hours of
7:30 a.m.-4:00 p.m., and Sunday closure. Accepted time slots are held in memory
only while the server is running; availability checks do not include external
or pre-existing reservations. Email delivery and persistent storage are not
configured.
## Project Structure
```text
project-folder/
├── frontend/
│   ├── index.html  (Homepage)
    ├── FAQ.html
    ├── roombooking.html
    ├── reference.html
│   └── script.js
├── backend/
│   └── app.js
├── package.json
└── README.md
```

## How to Install and Run the Project
In VS code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:
```bash
npm init -y
npm install express path
node backend/app.js

```
Open http://localhost:8080  in a browser and test the interactive web app.
