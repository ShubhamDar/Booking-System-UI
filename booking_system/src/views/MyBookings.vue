<template>
  <div class="booking-list fade-enter-active">
    <div class="header-section glass-panel">
      <h2>My Bookings</h2>
      <p class="subtitle">Review your scheduled appointments</p>

      <div class="search-bar">
        <input v-model.number="user_id" type="number" placeholder="Enter your User ID" />
        <button @click="fetchBookings">Search Bookings</button>
      </div>
    </div>

    <div v-if="hasSearched && bookings.length === 0" class="empty-state">
      <div class="glass-panel">
        <span class="icon">🔍</span>
        <p>No bookings found for this ID.</p>
      </div>
    </div>

    <div v-else class="grid-container">
      <SlotCard
        v-for="b in bookings"
        :key="b.datetime"
        :title="'Appointment'"
      >
        <p><strong>Coach ID:</strong> {{ b.coach_id }}</p>
        <p><strong>Time:</strong> {{ new Date(b.datetime).toLocaleString() }}</p>
      </SlotCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { getBookings } from "../services/api";
import SlotCard from "../components/SlotCard.vue";

const user_id = ref(null);
const bookings = ref([]);
const hasSearched = ref(false);

const fetchBookings = async () => {
  if (!user_id.value) return;
  try {
    const res = await getBookings(user_id.value);
    bookings.value = res.data || [];
    hasSearched.value = true;
  } catch (e) {
    console.error(e);
  }
};
</script>

<style scoped>
.header-section {
  max-width: 600px;
  margin: 0 auto 30px auto;
  text-align: center;
}

.subtitle {
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.search-bar {
  display: flex;
  gap: 15px;
}

.search-bar input {
  flex-grow: 1;
}

.search-bar button {
  width: auto;
  white-space: nowrap;
}

.empty-state {
  text-align: center;
  max-width: 400px;
  margin: 40px auto;
}

.empty-state .icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 15px;
}

.empty-state p {
  color: var(--text-secondary);
  font-size: 1.1rem;
}
</style>