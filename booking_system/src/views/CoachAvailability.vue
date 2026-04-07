<template>
  <div class="availability-container fade-enter-active">
    <div class="glass-panel form-card">
      <h2>Set Coach Availability</h2>
      <p class="subtitle">Configure your weekly schedule as a coach.</p>

      <div class="form-group">
        <label>Coach ID</label>
        <input v-model.number="form.coach_id" placeholder="Enter your Coach ID" />
      </div>

      <div class="form-group grid-2-col">
        <div>
          <label>Day</label>
          <input v-model="form.day" placeholder="e.g., Monday" />
        </div>
        <div>
          <label>Start Time</label>
          <input v-model="form.start_time" placeholder="09:00" />
        </div>
      </div>

      <div class="form-group">
        <label>End Time</label>
        <input v-model="form.end_time" placeholder="12:00" />
      </div>

      <button @click="submit" class="submit-btn">Save Availability</button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { setAvailability } from "../services/api";

const form = reactive({
  coach_id: null,
  day: "",
  start_time: "",
  end_time: ""
});

const submit = async () => {
  if (!form.coach_id || !form.day || !form.start_time || !form.end_time) {
    alert("Please fill all fields!");
    return;
  }
  try {
    await setAvailability(form);
    alert("Saved Successfully!");
  } catch (e) {
    alert("Error saving availability.");
  }
};
</script>

<style scoped>
.availability-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
}

.form-card {
  max-width: 500px;
  width: 100%;
}

.grid-2-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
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