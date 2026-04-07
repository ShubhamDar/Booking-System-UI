import { createRouter, createWebHistory } from "vue-router";

import Availability from "../views/CoachAvailability.vue";
import Slots from "../views/SlotsList.vue";
import Booking from "../views/BookingPage.vue";
import MyBookings from "../views/MyBookings.vue";

const routes = [
  { path: "/", component: Slots },
  { path: "/availability", component: Availability },
  { path: "/booking", component: Booking },
  { path: "/my-bookings", component: MyBookings }
];

export default createRouter({
  history: createWebHistory(),
  routes
});