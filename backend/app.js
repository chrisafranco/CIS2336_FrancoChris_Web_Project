const express = require("express");
const path = require("node:path");

const app = express();
const port = Number(process.env.PORT) || 8080;
const frontendDirectory = path.join(__dirname, "..", "frontend");
const reservations = [];
const roomNumbers = new Set(["1", "2", "3", "4", "5"]);

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

function parseTime(value) {
  if (typeof value !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) {
    return null;
  }

  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function validateSlot(input) {
  const room = String(input.room ?? "");
  const eventDate = input.eventDate;
  const startTime = input.startTime;
  const endTime = input.endTime;

  if (!roomNumbers.has(room)) {
    return { valid: false, status: 400, message: "Choose a room numbered 1-5." };
  }

  if (
    typeof eventDate !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(eventDate)
  ) {
    return { valid: false, status: 400, message: "Choose a valid request date." };
  }

  const date = new Date(`${eventDate}T00:00:00.000Z`);
  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== eventDate
  ) {
    return { valid: false, status: 400, message: "Choose a valid request date." };
  }

  const weekday = date.getUTCDay();
  if (weekday === 0) {
    return {
      valid: false,
      status: 422,
      message: "The campus is closed on Sundays. Choose a Monday through Saturday.",
    };
  }

  const startMinutes = parseTime(startTime);
  const endMinutes = parseTime(endTime);
  if (startMinutes === null || endMinutes === null) {
    return {
      valid: false,
      status: 400,
      message: "Enter a valid start time and end time.",
    };
  }

  const openingMinutes = 7 * 60 + 30;
  const closingMinutes = weekday === 6 ? 16 * 60 : 21 * 60;
  if (startMinutes < openingMinutes || startMinutes >= closingMinutes) {
    return {
      valid: false,
      status: 422,
      message:
        weekday === 6
          ? "Saturday bookings are available from 7:30 a.m. to 4:00 p.m."
          : "Monday-Friday bookings are available from 7:30 a.m. to 9:00 p.m.",
    };
  }

  if (endMinutes <= startMinutes) {
    return {
      valid: false,
      status: 422,
      message: "End time must be after the start time.",
    };
  }

  if (endMinutes > closingMinutes) {
    return {
      valid: false,
      status: 422,
      message:
        weekday === 6
          ? "Saturday bookings must end by 4:00 p.m."
          : "Monday-Friday bookings must end by 9:00 p.m.",
    };
  }

  const conflict = reservations.some(
    (reservation) =>
      reservation.room === room &&
      reservation.eventDate === eventDate &&
      startMinutes < reservation.endMinutes &&
      endMinutes > reservation.startMinutes
  );

  if (conflict) {
    return {
      valid: false,
      status: 409,
      message:
        "That room is already booked during part of this time. Choose another room or time.",
    };
  }

  return {
    valid: true,
    slot: {
      room,
      eventDate,
      startTime,
      endTime,
      startMinutes,
      endMinutes,
    },
  };
}

app.get("/api/availability", (request, response) => {
  const result = validateSlot(request.query);
  if (!result.valid) {
    return response
      .status(result.status)
      .json({ available: false, message: result.message });
  }

  return response.json({
    available: true,
    message: "This room is available for that time.",
  });
});

app.post("/api/bookings", (request, response) => {
  const booking = request.body || {};
  const fullName = typeof booking.fullName === "string" ? booking.fullName.trim() : "";
  const email = typeof booking.email === "string" ? booking.email.trim() : "";
  const eventName =
    typeof booking.eventName === "string" ? booking.eventName.trim() : "";
  const details = typeof booking.details === "string" ? booking.details : "";
  const attendance = Number(booking.attendees);

  if (!fullName || fullName.length > 120) {
    return response.status(400).json({
      message: "Enter your name using no more than 120 characters.",
    });
  }

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return response.status(400).json({ message: "Enter a valid email address." });
  }

  if (!eventName || eventName.length > 120) {
    return response.status(400).json({
      message: "Enter an event name using no more than 120 characters.",
    });
  }

  if (!Number.isInteger(attendance) || attendance < 1 || attendance > 4) {
    return response
      .status(400)
      .json({ message: "Expected attendance must be between 1 and 4." });
  }

  if (details.length > 2000) {
    return response
      .status(400)
      .json({ message: "Additional details must be 2,000 characters or fewer." });
  }

  const result = validateSlot(booking);
  if (!result.valid) {
    return response
      .status(result.status)
      .json({ message: result.message });
  }

  reservations.push(result.slot);
  return response.status(201).json({
    message:
      "Your request has been received. This demo does not send email, and accepted room times are held in memory until the server restarts.",
  });
});

app.use(
  express.static(frontendDirectory, {
    index: false,
  })
);

app.get("/", (_request, response) => {
  response.sendFile(path.join(frontendDirectory, "homepage.html"));
});

app.use((error, _request, response, next) => {
  if (error.type === "entity.parse.failed") {
    return response.status(400).json({ message: "The request body is not valid JSON." });
  }

  return next(error);
});

app.listen(port, () => {
  console.log(`UH Sugar Land Student Center app listening on port ${port}`);
});
