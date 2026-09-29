<template>
  <div class="app-shell">
    <button
      class="theme-toggle"
      type="button"
      @click="toggleTheme"
      :aria-label="isDark ? 'Ativar tema claro' : 'Ativar tema escuro'"
      :class="{ 'is-dark': isDark }"
    >
      <span class="track">
        <span class="thumb">
          <span class="thumb-icon">{{ isDark ? '🌙' : '☀️' }}</span>
        </span>
      </span>
      <span class="theme-label">{{ isDark ? 'Claro' : 'Escuro' }}</span>
    </button>
    <router-view />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

const isDark = ref(false);

const applyTheme = () => {
  document.body.dataset.theme = isDark.value ? 'dark' : 'light';
};

const toggleTheme = () => {
  isDark.value = !isDark.value;
};

onMounted(() => {
  applyTheme();
});

watch(isDark, () => {
  applyTheme();
}, { immediate: true });
</script>

<style>
:root {
  --bg: #0b1120;
  --bg-strong: #111827;
  --surface: #111c2f;
  --surface-soft: #17253d;
  --surface-elevated: #1b2941;
  --surface-contrast: #f8fafc;
  --primary: #60a5fa;
  --primary-dark: #3b82f6;
  --secondary: #94a3b8;
  --text: #e5eefb;
  --muted: #9fb0c8;
  --success: #34d399;
  --danger: #f87171;
  --shadow-soft: 0 20px 45px rgba(2, 6, 23, 0.45);
  --shadow-card: 0 12px 28px rgba(15, 23, 42, 0.22);
  --radius-lg: 24px;
  --radius-md: 18px;
  --radius-sm: 12px;
}

body[data-theme='light'] {
  --bg: #edf4ff;
  --bg-strong: #e3ecff;
  --surface: #ffffff;
  --surface-soft: #f8fafc;
  --surface-elevated: #eef4ff;
  --surface-contrast: #0f172a;
  --primary: #2563eb;
  --primary-dark: #1d4ed8;
  --secondary: #475569;
  --text: #1f2937;
  --muted: #64748b;
  --success: #22c55e;
  --danger: #ef4444;
  --shadow-soft: 0 18px 40px rgba(15, 23, 42, 0.1);
  --shadow-card: 0 12px 28px rgba(15, 23, 42, 0.08);
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  min-height: 100%;
  background:
    radial-gradient(circle at top, rgba(96, 165, 250, 0.18), transparent 35%),
    linear-gradient(180deg, var(--bg-strong) 0%, var(--bg) 100%);
  color: var(--text);
  font-family: 'Segoe UI', Avenir, Helvetica, Arial, sans-serif;
  transition: background 0.3s ease, color 0.3s ease;
}

body {
  min-height: 100vh;
}

#app {
  min-height: 100vh;
  font-family: 'Segoe UI', Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--text);
}

button, input, a {
  font: inherit;
}

.app-shell {
  position: relative;
  min-height: 100vh;
}

.theme-toggle {
  position: fixed;
  top: 18px;
  right: 20px;
  z-index: 20;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  background: rgba(15, 23, 42, 0.72);
  color: #f8fafc;
  border-radius: 999px;
  padding: 8px 12px 8px 10px;
  cursor: pointer;
  box-shadow: 0 12px 24px rgba(2, 6, 23, 0.2);
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  backdrop-filter: blur(8px);
}

body[data-theme='light'] .theme-toggle {
  background: rgba(255, 255, 255, 0.9);
  color: #0f172a;
  border-color: rgba(148, 163, 184, 0.5);
}

.theme-toggle:hover {
  transform: translateY(-1px) scale(1.01);
  box-shadow: 0 16px 28px rgba(2, 6, 23, 0.24);
}

.theme-toggle:active {
  transform: translateY(0);
}

.track {
  position: relative;
  width: 54px;
  height: 28px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.22);
  border: 1px solid rgba(148, 163, 184, 0.22);
  transition: background 0.3s ease, border-color 0.3s ease;
}

.thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: linear-gradient(135deg, #facc15 0%, #f59e0b 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(245, 158, 11, 0.4);
  transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
}

.is-dark .thumb {
  transform: translateX(26px);
  background: linear-gradient(135deg, #dbeafe 0%, #60a5fa 100%);
  box-shadow: 0 4px 10px rgba(59, 130, 246, 0.35);
}

.thumb-icon {
  font-size: 0.72rem;
  transform: translateY(-1px);
}

.theme-label {
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}
</style>
