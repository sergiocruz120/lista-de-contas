<template>
  <div class="page-shell">
    <section class="hero-card">
      <span class="eyebrow">Dashboard pessoal</span>
      <h1>Olá, Francilene! 👋</h1>
      <p>Bem-vindo à sua aplicação de lista de contas! 📋</p>
      <p>Gerencie suas despesas de forma simples, rápida e organizada. 🧾</p>
      <p>Adicione, acompanhe e remova contas sem complicação. ✅</p>
      <p>Explore as funcionalidades e mantenha o controle. 🚀</p>
    </section>

    <section class="section-header">
      <h2>Lista de Contas</h2>
    </section>

    <div class="cities-grid">
      <router-link
        class="city-card"
        :to="{ name: 'lista', params: { cidade: 'fortaleza' } }"
      >
        <span class="city-icon">🏝️</span>
        <div>
          <strong>Fortaleza</strong>
          <small>Contas da cidade</small>
        </div>
      </router-link>

      <router-link
        class="city-card"
        :to="{ name: 'lista', params: { cidade: 'salvador' } }"
      >
        <span class="city-icon">⛪</span>
        <div>
          <strong>Salvador</strong>
          <small>Contas da cidade</small>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
// sem lógica extra
</script>

<style scoped>
.page-shell {
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 20px 40px;
}

.hero-card {
  background: linear-gradient(135deg, var(--surface) 0%, var(--surface-elevated) 100%);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 24px;
  padding: 32px 28px;
  box-shadow: var(--shadow-soft);
  text-align: center;
}

.eyebrow {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(96, 165, 250, 0.12);
  color: var(--primary);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 8px;
}

h1 {
  color: var(--surface-contrast);
  font-size: clamp(2.1rem, 3vw, 3rem);
  margin: 10px 0 18px;
}

.hero-card p {
  margin: 10px 0;
  font-size: 1.05rem;
  color: var(--muted);
  line-height: 1.6;
  font-weight: 500;
}

.section-header {
  margin: 32px 0 18px;
}

h2 {
  color: var(--surface-contrast);
  font-size: clamp(1.5rem, 2vw, 2.2rem);
  background: linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);
  padding: 16px 18px;
  border-radius: 16px;
  text-align: center;
  margin: 0;
  box-shadow: var(--shadow-card);
}

.cities-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 18px;
}

.city-card {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 104px;
  background: linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 18px;
  padding: 20px 22px;
  text-decoration: none;
  color: var(--text);
  box-shadow: var(--shadow-card);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.city-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 30px rgba(15, 23, 42, 0.12);
  border-color: rgba(96, 165, 250, 0.35);
}

.city-icon {
  flex: 0 0 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(96, 165, 250, 0.2), rgba(59, 130, 246, 0.35));
  font-size: 1.7rem;
}

.city-card strong {
  display: block;
  font-size: 1.15rem;
  margin-bottom: 4px;
  color: var(--surface-contrast);
}

.city-card > div {
  flex: 1;
  min-width: 0;
}

.city-card small {
  color: var(--muted);
}

@media (max-width: 768px) {
  .page-shell {
    padding: 0 14px 30px;
    margin-top: 20px;
  }

  .hero-card {
    padding: 24px 18px;
  }

  .hero-card p {
    font-size: 0.97rem;
  }

  .city-card {
    padding: 18px 16px;
  }
}

@media (max-width: 560px) {
  .cities-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>