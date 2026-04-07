<template>
  <div class="slots-container fade-enter-active">
    <div class="header-section glass-panel">
      <h2>Available Slots</h2>
      <p class="subtitle">Find and book the perfect time with your coach.</p>

      <div class="search-bar">
        <input v-model.number="coach_id" type="number" placeholder="Coach ID" />
        <input v-model="date" type="date" />
        <button @click="fetchSlots">Search Slots</button>
      </div>
    </div>

    <div v-if="hasSearched && slots.length === 0" class="empty-state">
      <div class="glass-panel">
        <span class="icon">🗓️</span>
        <p>No slots available for this coach on selected date.</p>
      </div>
    </div>

    <div v-else class="grid-container">
      <SlotCard
        v-for="slot in slots"
        :key="slot"
        :title="'Available Slot'"
      >
        <p><strong>Time:</strong> {{ new Date(slot).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }}</p>
        <p><strong>Date:</strong> {{ new Date(slot).toLocaleDateString() }}</p>
        
        <template #footer>
          <router-link :to="{ path: '/booking' }" class="book-btn">
            Book Now
          </router-link>
        </template>
      </SlotCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { getSlots } from "../services/api";
import SlotCard from "../components/SlotCard.vue";

const coach_id = ref(null);
const date = ref("");
const slots = ref([]);
const hasSearched = ref(false);

const fetchSlots = async () => {
  if (!coach_id.value || !date.value) {
    alert("Enter coach ID and date");
    return;
  }

  try {
    const res = await getSlots(coach_id.value, date.value);
    slots.value = res.data || [];
    hasSearched.value = true;
  } catch (e) {
    console.error("Failed to fetch slots", e);
  }
};
</script>

<style scoped>
.header-section {
  max-width: 700px;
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
  flex: 1;
}

.search-bar button {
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

.book-btn {
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent-color);
  padding: 8px 16px;
  border-radius: 6px;
  background: rgba(56, 189, 248, 0.1);
  transition: var(--transition-fast);
}

.book-btn:hover {
  background: rgba(56, 189, 248, 0.2);
}
</style>