<template>
  <div class="slot-card glass-panel">
    <div class="card-header">
      <span class="icon">🕒</span>
      <h3>{{ title }}</h3>
    </div>
    <div class="card-body">
      <slot></slot>
    </div>
    <div class="card-footer" v-if="$slots.footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String
});
</script>

<style scoped>
.slot-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  transition: transform var(--transition-fast);
}

.slot-card:hover {
  transform: translateY(-5px);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--glass-border);
}

.card-header h3 {
  margin: 0;
  font-size: 1.2rem;
  color: #fff;
}

.icon {
  font-size: 1.5rem;
}

.card-body {
  flex-grow: 1;
  color: var(--text-secondary);
  line-height: 1.6;
}

.card-footer {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px dashed var(--glass-border);
  display: flex;
  justify-content: flex-end;
}
</style>