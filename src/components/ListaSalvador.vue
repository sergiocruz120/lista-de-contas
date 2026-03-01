<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="teste">
    <h2>Contas de Salvador</h2>
    <div class="entrada">
      <input
        class="input-text"
        @keyup.enter="adicionar"
        v-model="conta2"
        id="conta"
        type="text"
        placeholder="Digite uma conta..."
      />
      <button @click="adicionar">
        <i class="fa-solid fa-plus"></i>
        <span class="add">Adicionar</span>
      </button>
    </div>
    <div class="data"></div>
    <table class="table table-striped">
      <thead>
        <tr class="tr">
          <th></th>
          <th>Jan</th>
          <th>Fev</th>
          <th>Mar</th>
          <th>Abr</th>
          <th>Mai</th>
          <th>Jun</th>
          <th>Jul</th>
          <th>Ago</th>
          <th>Set</th>
          <th>Out</th>
          <th>Nov</th>
          <th>Dez</th>
          <th>Lixeira</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(conta, rowIndex) in contas" :key="rowIndex">
          <td>{{ conta }}</td>
          <td v-for="(_, monthIndex) in 12" :key="monthIndex">
            <input
              type="checkbox"
              :checked="
                $store.state.checkboxes[rowIndex]?.[monthIndex] || false
              "
              @change="
                $store.dispatch('updateCheckbox', {
                  rowIndex,
                  monthIndex,
                  isChecked: $event.target.checked,
                })
              "
            />
          </td>
          <td>
            <span class="lixeira" @click="excluirConta(rowIndex)">🗑️</span>
          </td>
        </tr>
      </tbody>
    </table>
    <router-link class="voltar" to="/">Voltar</router-link>
  </div>
</template>

<script setup>
import { useStore } from "vuex";
import { computed } from "vue";
import { ref, onMounted } from "vue";

const ano = new Date().getFullYear();
onMounted(() => {
  const dataElement = document.querySelector(".data");
  if (dataElement) {
    dataElement.textContent = `Ano: ${ano}`;
  }
});

const store = useStore();
const conta2 = ref("");

const contas = computed(() => store.getters.getContas2);

const adicionar = () => {
  if (conta2.value) {
    store.commit("setContas2", conta2.value);
    conta2.value = "";
  }
};

const excluirConta = (index) => {
  store.commit("excluirConta2", index);
};
</script>

<style scoped lang="scss">
.lixeira {
  cursor: pointer;
  font-size: 15px;
  translate: 0px 0px;
  transition: font-size 0.3s ease;
  padding: 4px 5px;
  border-radius: 5px;
  color: #fff;

  &:hover {
    font-size: 20px;
  }
}
.entrada {
  position: absolute;
  top: 25%;
  left: 15%;

  input {
    width: 250px;
    height: 20px;
    border-top-left-radius: 5px;
    border-bottom-left-radius: 5px;
    padding: 10px;
    font-size: 19px;
    border: 1px solid #ccc;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);

    &:focus {
      outline: none;
      border: solid 2px #44a53b;
      box-shadow: 0 0 5px rgba(68, 165, 59, 0.5);
    }
    &::placeholder {
      color: #999;
      font-style: italic;
      font-size: 22px;
    }
  }
  button {
    height: 43px;
    border-top-right-radius: 5px;
    border-bottom-right-radius: 5px;
    color: #5e5e5e;
    font-size: 19px;
    border: solid 1px #ccc;
    font-weight: bold;
    background-color: #e7e7e7;
    padding: 0px 15px;
    cursor: pointer;

    &:hover {
      background-color: #3a5673;
      color: #fff;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
    }

    i {
      margin-right: 5px;
    }
  }
}
h2 {
  color: #ffffff;
  font-size: 30px;
  background-color: #35495e;
  padding: 15px 30px;
  border-radius: 5px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}
.table thead tr th {
  background-color: #35495e;
  color: #ffffff;
  font-size: 20px;  
  width: 70px;
  height: 40px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}
.table thead tr th:nth-child(14) {
  width: 30px;
  height: 40px;
  padding-left: 5px;
  padding-right: 2px;
  border-radius: 5px;
  font-weight: lighter;
  font-size: 14px;
  color: rgb(255, 8, 8);
}
.table thead tr th:nth-child(1) {
  width: 100px;
  max-width: 100px;
  font-weight: bold;
  font-size: 18px;
  border-radius: 5px;
  overflow: hidden;
}

.table tbody tr td {
  width: 70px;
  height: 40px;
  border: #b5e4b7 solid 2px;
}
.table tbody tr td:hover {
  background-color: #eeeeee;
  transition: background-color 0.3s ease;
}
.table tbody tr td:nth-child(1) {
  width: 100px;
  max-width: 100px;
  font-weight: bold;
  font-size: 18px;
  border-radius: 5px;
  overflow: hidden;
}
.table tbody tr td:nth-child(14) {
  border-radius: 5px;
  width: 20px;
  height: 40px;
}
.teste {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 20px auto;
}
.teste [type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: #52974c;
  cursor: pointer;
  border: none;
}
.teste [type="checkbox"]:hover {
  transform: scale(1.2);
  transition: transform 0.2s ease;
}
.table {
  margin-top: 110px;
  border-collapse: separate;
  border-spacing: 2px; /* Espaço entre células */
  max-width: 70%;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  padding: 15px;
}

.voltar {
  position: absolute;
  top: 5%;
  left: 5%;
  display: inline-block;
  text-decoration: none;
  color: #fff;
  padding: 5px 12px;
  border-radius: 5px;
  background-color: #35495e;
  transition: background-color 0.3s ease;

  &:hover {
      background-color: #3a5673;
      color: #fff;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
    }
}
.data {
  position: absolute;
  top: 25%;
  left: 73%;
  font-size: 30px;
  color: #606060;
  font-weight: bold;
  background-color: #e3e3e3;
  padding: 6px 14px;
  border-radius: 5px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}
</style>
