<template>
  <button class="base-button" v-bind="$attrs">
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  height: 48px;
  border: 1px solid var(--primary);
  border-radius: 0 12px 12px 0;
  font-size: 0.98rem;
  font-weight: 700;
  padding: 0 18px;
  cursor: pointer;
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%);
  color: #f8fafc;
  box-shadow: 0 10px 20px rgba(59, 130, 246, 0.22);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.base-button:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
  box-shadow: 0 12px 24px rgba(59, 130, 246, 0.28);
}

.base-button:active {
  transform: translateY(0);
}
</style>