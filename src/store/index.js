import { createStore } from 'vuex';
import createPersistedState from 'vuex-persistedstate';
import { createContaModule } from './modules/contaModule';

export default createStore({
  modules: {
    fortaleza: createContaModule(),
    salvador: createContaModule()
  },
  plugins: [createPersistedState()]
});