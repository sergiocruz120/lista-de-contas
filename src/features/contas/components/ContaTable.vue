<template>
  <table class="table table-striped">
    <thead>
      <tr>
        <th></th>
        <th v-for="mes in meses" :key="mes">{{ mes }}</th>
        <th>Lixeira</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(conta, rowIndex) in contas" :key="rowIndex">
        <td>{{ conta }}</td>
        <td v-for="(_, monthIndex) in 12" :key="monthIndex">
          <input
            type="checkbox"
            :checked="checkboxes[rowIndex]?.[monthIndex] || false"
            @change="$emit('update-checkbox', rowIndex, monthIndex, $event.target.checked)"
          />
        </td>
        <td>
          <span class="lixeira" @click="$emit('excluir-conta', rowIndex)">🗑️</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  contas: { type: Array, required: true },
  checkboxes: { type: Object, required: true }
});
defineEmits(['update-checkbox', 'excluir-conta']);

const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
</script>

<style scoped>
.lixeira {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: transform 0.2s ease, background-color 0.2s ease;
  background: rgba(239, 68, 68, 0.08);
}

.lixeira:hover {
  transform: scale(1.1);
  background: rgba(239, 68, 68, 0.14);
}

.table {
  --table-bg: #ffffff;
  --table-head-start: #f8fafc;
  --table-head-end: #e2e8f0;
  --table-text: #1f2937;
  --table-muted: #991b1b;
  --table-border: rgba(148, 163, 184, 0.28);
  --table-row-border: rgba(148, 163, 184, 0.18);
  --table-hover: #f8fafc;
  width: min(100%, 900px);
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  border-radius: 18px;
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.08);
  background: var(--table-bg);
  border: 1px solid var(--table-border);
  transition: background 0.35s ease, color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
}

:global(body[data-theme='dark']) .table {
  --table-bg: #19273b;
  --table-head-start: #26364b;
  --table-head-end: #223147;
  --table-text: #dce5f1;
  --table-muted: #fca5a5;
  --table-border: rgba(148, 163, 184, 0.2);
  --table-row-border: rgba(148, 163, 184, 0.12);
  --table-hover: #22334a;
  box-shadow: 0 18px 36px rgba(2, 6, 23, 0.24);
}

.table thead tr th {
  background: linear-gradient(135deg, var(--table-head-start) 0%, var(--table-head-end) 100%);
  color: var(--table-text);
  font-size: 0.95rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  width: 70px;
  height: 52px;
  border-bottom: 1px solid var(--table-border);
  transition: background 0.35s ease, color 0.35s ease, border-color 0.35s ease;
}

.table thead tr th:first-child {
  width: 180px;
  text-align: left;
  padding-left: 18px;
}

.table thead tr th:last-child {
  width: 70px;
  color: var(--table-muted);
}

.table tbody tr td {
  width: 70px;
  height: 54px;
  border-bottom: 1px solid var(--table-row-border);
  text-align: center;
  background: var(--table-bg);
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}

.table tbody tr td:first-child {
  width: 180px;
  padding-left: 18px;
  text-align: left;
  font-weight: 600;
  font-size: 1rem;
  color: var(--table-text);
}

.table tbody tr td:last-child {
  width: 70px;
}

.table tbody tr:hover td {
  background-color: var(--table-hover);
}

.table [type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #22c55e;
  cursor: pointer;
  border: none;
}

.table [type="checkbox"]:hover {
  transform: scale(1.08);
  transition: transform 0.2s ease;
}
</style>