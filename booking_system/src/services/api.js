import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/v1"
});

// Availability
export const setAvailability = (data) =>
  API.post("/coaches/availability", data);

// Get Slots
export const getSlots = (coach_id, date) =>
  API.get("/users/slots", {
    params: { coach_id, date }
  });

// Book Slot
export const bookSlot = (data) =>
  API.post("/users/bookings", data);

// Get Bookings
export const getBookings = (user_id) =>
  API.get("/users/bookings", {
    params: { user_id }
  });