<template>
  <div>
    <div class="apresentação">
      <h1>Olá, Francilene! &#x1F44B;</h1>
      <p>Bem-vindo à sua aplicação de lista de contas! &#x1F4CB;</p>
      <p>Esta é uma aplicação simples para gerenciar suas contas. &#x1F9FE;</p>
      <p>Você pode adicionar, editar e remover contas facilmente. &#x2705;</p>
      <p>Explore as funcionalidades e aproveite! &#x1F680;</p>
    </div>
    <h2>Lista de Contas</h2>
    <ul>
      <router-link class="link" to="/fortaleza"><li>Contas - Fortaleza &#x1F3DD;</li></router-link>
    </ul>
    <ul>
      <router-link class="link" to="/salvador"><li>Contas - Salvador &#x26FA;</li></router-link>
    </ul>
  </div>
</template>

<script>
export default {

}
</script>

<style>

</style>
<style scoped>
h1 {
  color: #42b983;
  font-size: 36px;
}
.apresentação {
  text-align: center;
  background-color: rgb(230, 230, 230);
  padding: 20px;
  border-radius: 10px;
  margin: 20px auto;
  max-width: 600px;
}
.apresentação p {
  font-size: 19px;
  color: #35495e;
  font-weight: bold;
}
h2 {
  color: #42b983;
  font-size: 30px;
  background-color: #35495e;
  padding: 15px;
  border-radius: 5px;
  text-align: center;
  margin: 20px auto;
  width: 98%;
  color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.4s ease;
}
ul {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 20px auto;
  padding: 0;
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  list-style-type: none;
  background-color: rgb(230, 230, 230);
  transition: all 0.4s ease;
}
ul:hover {
  background-color: #d3d3d3;
}
li {
  padding: 8px 16px;
  transition: all 0.4s ease;
}
ul li:hover {
  color: #42b954;
  cursor: pointer;
  font-size: 22px;
}
.link {
  text-decoration: none;
  color: #656565;
  font-size: 20px;
  text-align: center;
}
.link:hover {
  color: #35495e;
}

</style>