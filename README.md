# Web Project Assignment
This is a UH Sugar Land Student Center Web App designed to provide students with an accessible and convenient platform to access important campus information, explore available services, and submit requests online.

## How to Install and Run the Project
In VS code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:
```bash
npm init -y
npm install express path
node backend/app.js

```
Open http://localhost:8080  in a browser to go to the homepage.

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
## How to Use the Project

#### Homepage
The homepage features several navigation options in the top-right corner, each directing the user to a different page within the website, those being: "FAQ," "Room Booking," and "References".

#### FAQ
Selecting "FAQ" takes the user to a web page where you can find answers to questions about the University of Houston Sugar Land campus.

On the left-hand side, there is links tied to which question on the page the user wants to skip to.

#### Room Booking
Selecting "Room Booking" takes the user to a page containing a form. All of the fields are required except for "Additional details".

The "Room or space requested" field opens a dropdown menu with all of the rooms available.

The "Requested date" field opens a calendar menu with all the future dates and does not let the user select past dates.

The “Expected attendance” field displays up and down arrows that allows the user to select up to four attendees.

The backend enforces weekday hours of 7:30 a.m.-9:00 p.m., Saturday hours of 7:30 a.m.-4:00 p.m., and Sunday closure. Accepted time slots are held in memory only while the server is running; availability checks do not include external or pre-existing reservations. Email delivery and persistent storage are not configured.
- `GET /api/availability?room=1&eventDate=2026-12-07&startTime=09:00&endTime=10:00`
  checks the schedule and detects conflicts.
- `POST /api/bookings` validates the request and accepts or declines it.

If all fields are correct, selecting "Review request" at the bottom of the form will open a confirmation message.

#### References
Selecting "References," takes the user to a chronological record of the prompts used to design and update this website. Prompts are grouped by project area; repeated prompts are retained. Image attachments are marked where they were included.