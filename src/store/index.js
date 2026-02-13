import { createStore } from "vuex";
import createPersistedState from "vuex-persistedstate";

export default createStore({
  state: {
    contas: [],
    checkboxes: {},
    contas2: [],
    checkboxes2: {},
  },
  getters: {
    getContas: (state) => state.contas,

    getContas2: (state) => state.contas2,
  },
  mutations: {
    excluirConta: (state, index) => {
      state.contas.splice(index, 1);
      delete state.checkboxes[index];

      const newCheckboxes = {};
      Object.keys(state.checkboxes).forEach((oldIndex) => {
        if (parseInt(oldIndex) > index) {
          newCheckboxes[parseInt(oldIndex) - 1] = state.checkboxes[oldIndex];
        } else if (parseInt(oldIndex) < index) {
          newCheckboxes[oldIndex] = state.checkboxes[oldIndex];
        }
      });
      state.checkboxes = newCheckboxes;
    },
    excluirConta2: (state, index) => {
      state.contas2.splice(index, 1);
      delete state.checkboxes2[index];

      const newCheckboxes = {};
      Object.keys(state.checkboxes2).forEach((oldIndex) => {
        if (parseInt(oldIndex) > index) {
          newCheckboxes[parseInt(oldIndex) - 1] = state.checkboxes2[oldIndex];
        } else if (parseInt(oldIndex) < index) {
          newCheckboxes[oldIndex] = state.checkboxes2[oldIndex];
        }
      });
      state.checkboxes2 = newCheckboxes;
    },

    setContas: (state, conta) => {
      state.contas.unshift(conta);

      const newCheckboxes = {};
      Object.keys(state.checkboxes).forEach((oldIndex) => {
        newCheckboxes[parseInt(oldIndex) + 1] = state.checkboxes[oldIndex];
      });
      state.checkboxes = newCheckboxes;
      state.checkboxes[0] = {};
    },
    setContas2: (state, conta) => {
      state.contas2.unshift(conta);

      const newCheckboxes = {};
      Object.keys(state.checkboxes2).forEach((oldIndex) => {
        newCheckboxes[parseInt(oldIndex) + 1] = state.checkboxes2[oldIndex];
      });
      state.checkboxes2 = newCheckboxes;
      state.checkboxes2[0] = {};
    },
    setCheckboxState(state, { rowIndex, monthIndex, isChecked }) {
      if (!state.checkboxes[rowIndex]) {
        state.checkboxes[rowIndex] = {};
      }
      state.checkboxes[rowIndex][monthIndex] = isChecked;
    },
    setCheckboxState2(state, { rowIndex, monthIndex, isChecked }) {
      if (!state.checkboxes2[rowIndex]) {
        state.checkboxes2[rowIndex] = {};
      }
      state.checkboxes2[rowIndex][monthIndex] = isChecked;
    },
  },
  actions: {
    updateCheckbox({ commit }, payload) {
      commit("setCheckboxState", payload);
    },
    updateCheckbox2({ commit }, payload) {
      commit("setCheckboxState2", payload);
    },
    // fetchContas: async ({ commit }) => {
    //   const response = await fetch('http://localhost:3000/contas')
    //   const data = await response.json()
    //   commit('setContas', data)
    // },
    // fetchContas2: async ({ commit }) => {
    //   const response = await fetch('http://localhost:3000/contas2')
    //   const data = await response.json()
    //   commit('setContas2', data)
    // }
  },
  modules: {},
  plugins: [createPersistedState()],
});
