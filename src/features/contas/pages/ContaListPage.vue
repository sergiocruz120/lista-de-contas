<template>
  <div class="page-shell">
    <header class="topbar">
      <router-link class="voltar" to="/">Voltar</router-link>
      <div class="meta-pill" :style="dataStyle">{{ ano }}</div>
    </header>

    <section class="header-card">
      <div class="header-copy">
        <span class="eyebrow">Gestão de despesas</span>
        <h2 :style="tituloStyle">Contas de {{ cidadeFormatada }}</h2>
      </div>
    </section>

    <div class="form-panel">
      <BaseInput v-model="novaConta" @keyup.enter="adicionar" placeholder="Digite uma conta..." />
      <BaseButton @click="adicionar" :style="botaoStyle">
        <i class="fa-solid fa-plus"></i> Adicionar
      </BaseButton>
    </div>

    <section class="tips-section" aria-label="Dicas para cuidar do dinheiro">
      <article class="tip-card">
        <span class="tip-label">Planejamento</span>
        <p>Organize seus gastos para evitar surpresas no fim do mês.</p>
      </article>
      <article class="tip-card">
        <span class="tip-label">Economia</span>
        <p>Guardar um pouco por mês já ajuda a construir tranquilidade.</p>
      </article>
    </section>

    <div class="table-wrapper">
      <ContaTable
        :contas="contas"
        :checkboxes="checkboxes"
        @update-checkbox="updateCheckbox"
        @excluir-conta="excluirConta"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useStore } from 'vuex';
import BaseInput from '@/shared/components/BaseInput.vue';
import BaseButton from '@/shared/components/BaseButton.vue';
import ContaTable from '@/features/contas/components/ContaTable.vue';

const props = defineProps({
  cidade: {
    type: String,
    required: true,
    validator: (v) => ['fortaleza', 'salvador'].includes(v)
  }
});

const store = useStore();
const novaConta = ref('');
const ano = new Date().getFullYear();

const contas = computed(() => store.getters[`${props.cidade}/getContas`]);
const checkboxes = computed(() => store.state[props.cidade].checkboxes);

const adicionar = () => {
  if (novaConta.value) {
    store.commit(`${props.cidade}/setContas`, novaConta.value);
    novaConta.value = '';
  }
};

const updateCheckbox = (rowIndex, monthIndex, isChecked) => {
  store.dispatch(`${props.cidade}/updateCheckbox`, { rowIndex, monthIndex, isChecked });
};

const excluirConta = (index) => {
  store.commit(`${props.cidade}/excluirConta`, index);
};

const cidadeFormatada = computed(() => props.cidade.charAt(0).toUpperCase() + props.cidade.slice(1));

const tituloStyle = computed(() => ({
  color: props.cidade === 'fortaleza' ? '#1f2937' : '#ffffff',
  background: props.cidade === 'fortaleza' ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' : 'linear-gradient(135deg, #35495e 0%, #1f2c3a 100%)',
  border: props.cidade === 'fortaleza' ? '1px solid rgba(148, 163, 184, 0.5)' : '1px solid rgba(255,255,255,0.15)',
  boxShadow: props.cidade === 'fortaleza' ? '0 16px 28px rgba(15, 23, 42, 0.08)' : '0 16px 28px rgba(15, 23, 42, 0.12)'
}));

const botaoStyle = computed(() => ({
  background: props.cidade === 'fortaleza'
    ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
    : 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
  color: props.cidade === 'fortaleza' ? '#ffffff' : '#1f2937',
  borderColor: props.cidade === 'fortaleza' ? '#1d4ed8' : '#94a3b8'
}));

const dataStyle = computed(() => ({
  background: props.cidade === 'fortaleza'
    ? 'linear-gradient(135deg, #1f2937 0%, #111827 100%)'
    : 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
  color: props.cidade === 'fortaleza' ? '#ffffff' : '#1f2937',
  boxShadow: props.cidade === 'fortaleza' ? '0 12px 22px rgba(31, 41, 55, 0.2)' : '0 12px 22px rgba(148, 163, 184, 0.3)'
}));
</script>

<style scoped>
.page-shell {
  max-width: 1200px;
  margin: 36px auto 40px;
  padding: 0 20px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  padding-right: 140px;
}

.meta-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 90px;
  padding: 12px 18px;
  border-radius: 12px;
  font-size: 1.4rem;
  font-weight: 700;
  background: var(--surface);
  color: var(--surface-contrast);
  border: 1px solid rgba(148, 163, 184, 0.2);
  box-shadow: var(--shadow-card);
}

.header-card {
  background: linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 22px;
  padding: 20px 22px;
  box-shadow: var(--shadow-soft);
}

.eyebrow {
  display: inline-block;
  margin-bottom: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(96, 165, 250, 0.12);
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h2 {
  display: inline-block;
  width: auto;
  margin: 0;
  padding: 18px 28px;
  border-radius: 16px;
  font-size: clamp(1.7rem, 2.5vw, 2.6rem);
  font-weight: 700;
  color: var(--surface-contrast);
  background: linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);
  border: 1px solid rgba(148, 163, 184, 0.2);
}

.form-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 28px auto 18px;
  width: fit-content;
  background: rgba(15, 23, 42, 0.18);
  border: 1px solid rgba(148, 163, 184, 0.17);
  border-radius: 18px;
  padding: 8px;
  box-shadow: var(--shadow-card);
}

.tips-section {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin: 0 auto 24px;
  max-width: 900px;
}

.tip-card {
  min-height: 84px;
  padding: 12px 16px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 14px;
  background: linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);
  box-shadow: var(--shadow-card);
}

.tip-label {
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.tip-card p {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 0.92rem;
  line-height: 1.5;
}

.table-wrapper {
  display: flex;
  justify-content: center;
}

.voltar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  color: #ffffff;
  padding: 10px 16px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--surface-contrast) 0%, var(--surface) 100%);
  color: var(--bg);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: var(--shadow-card);
  font-weight: 700;
}

.voltar:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 22px rgba(15, 23, 42, 0.2);
}

@media (max-width: 768px) {
  .page-shell {
    padding: 0 12px 30px;
    margin-top: 20px;
  }

  .topbar {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
    padding-right: 0;
  }

  .header-card {
    padding: 18px 16px;
  }

  .form-panel {
    width: 100%;
    flex-direction: column;
    border-radius: 16px;
    padding: 10px;
  }

  .form-panel :deep(.base-input) {
    width: 100%;
    border-radius: 12px;
  }

  .form-panel :deep(.base-button) {
    width: 100%;
    border-radius: 12px;
    margin-top: 10px;
  }

  .table-wrapper {
    overflow-x: auto;
  }

  .table {
    min-width: 680px;
  }
}

@media (max-width: 560px) {
  .tips-section {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>