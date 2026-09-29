<template>
  <input
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
    v-bind="$attrs"
    class="base-input"
  />
</template>

<script setup>
defineProps(['modelValue']);
defineEmits(['update:modelValue']);
</script>

<style scoped>
.base-input {
  width: 280px;
  height: 48px;
  padding: 0 16px;
  border: 1px solid rgba(148, 163, 184, 0.4);
  border-radius: 12px 0 0 12px;
  font-size: 1rem;
  color: var(--text);
  background: rgba(15, 23, 42, 0.18);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
  transition: all 0.2s ease;
}

body[data-theme='light'] .base-input {
  background: rgba(255, 255, 255, 0.75);
}

.base-input:hover {
  border-color: rgba(148, 163, 184, 0.7);
}

.base-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.18);
  background: rgba(15, 23, 42, 0.12);
}

body[data-theme='light'] .base-input:focus {
  background: rgba(255, 255, 255, 0.92);
}

.base-input::placeholder {
  color: var(--muted);
  font-size: 0.95rem;
  font-style: normal;
}
</style>