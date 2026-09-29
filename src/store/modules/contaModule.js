// src/store/modules/contaModule.js
export const createContaModule = () => ({
  namespaced: true,
  state: () => ({
    contas: [],
    checkboxes: {}
  }),
  getters: {
    getContas: (state) => state.contas,
    getCheckboxes: (state) => state.checkboxes
  },
  mutations: {
    setContas: (state, conta) => {
      state.contas.unshift(conta);
      // reindexa checkboxes
      const newCheckboxes = {};
      Object.keys(state.checkboxes).forEach((oldIndex) => {
        newCheckboxes[parseInt(oldIndex) + 1] = state.checkboxes[oldIndex];
      });
      state.checkboxes = newCheckboxes;
      state.checkboxes[0] = {};
    },
    excluirConta: (state, index) => {
      state.contas.splice(index, 1);
      delete state.checkboxes[index];
      const newCheckboxes = {};
      Object.keys(state.checkboxes).forEach((oldIndex) => {
        const idx = parseInt(oldIndex);
        if (idx > index) newCheckboxes[idx - 1] = state.checkboxes[oldIndex];
        else if (idx < index) newCheckboxes[idx] = state.checkboxes[oldIndex];
      });
      state.checkboxes = newCheckboxes;
    },
    setCheckboxState: (state, { rowIndex, monthIndex, isChecked }) => {
      if (!state.checkboxes[rowIndex]) state.checkboxes[rowIndex] = {};
      state.checkboxes[rowIndex][monthIndex] = isChecked;
    }
  },
  actions: {
    updateCheckbox({ commit }, payload) {
      commit('setCheckboxState', payload);
    }
  }
});