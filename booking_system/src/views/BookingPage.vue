<template>
  <div class="booking-container fade-enter-active">
    <div class="glass-panel form-card">
      <h2>Book Appointment</h2>
      <p class="subtitle">Secure your slot with our coaches top-tier availability.</p>

      <div class="form-group">
        <label>User ID</label>
        <input v-model.number="form.user_id" type="number" placeholder="Enter your User ID" />
      </div>

      <div class="form-group">
        <label>Coach ID</label>
        <input v-model.number="form.coach_id" type="number" placeholder="Enter the Coach ID" />
      </div>

      <div class="form-group">
        <label>Date & Time</label>
        <input type="datetime-local" v-model="form.datetime" />
      </div>

      <button @click="submit" class="submit-btn">
        <span>Book Slot</span>
        <span class="btn-icon">✨</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { bookSlot } from "../services/api";

const form = reactive({
  user_id: null,
  coach_id: null,
  datetime: ""
});

const submit = async () => {
  if (!form.user_id || !form.coach_id || !form.datetime) {
    alert("Please fill all fields!");
    return;
  }
  const payload = {
    ...form,
    datetime: form.datetime + ":00"
  };

  try {
    await bookSlot(payload);
    alert("Booked!");
  } catch (e) {
    alert("Error booking slot.");
  }
};
</script>

<style scoped>
.booking-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
}

.form-card {
  max-width: 500px;
  width: 100%;
}

.subtitle {
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 25px;
  font-size: 0.95rem;
}

.submit-btn {
  margin-top: 15px;
}
</style>