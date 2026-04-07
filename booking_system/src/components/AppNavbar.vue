<template>
  <nav class="navbar glass-panel">
    <div class="nav-brand">
      <span class="logo-icon">📅</span>
      <h1>Appointment Booking</h1>
    </div>
    <div class="nav-links">
      <router-link to="/" class="nav-item">Slots List</router-link>
      <router-link to="/availability" class="nav-item">Coach Availability</router-link>
      <router-link to="/booking" class="nav-item">Booking Page</router-link>
      <router-link to="/my-bookings" class="nav-item">My Bookings</router-link>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 40px;
  border-radius: 0;
  border-left: none;
  border-right: none;
  border-top: none;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-brand h1 {
  margin: 0;
  font-size: 1.5rem;
  background: linear-gradient(to right, #38bdf8, #818cf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.logo-icon {
  font-size: 1.8rem;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-item {
  color: var(--text-primary);
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 8px;
  transition: var(--transition-fast);
}

.nav-item:hover,
.router-link-active {
  background: rgba(255, 255, 255, 0.1);
  color: var(--accent-color);
}
</style>