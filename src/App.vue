<!-- <template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link>
  </nav>
  <router-view/>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style> -->


<template>
 <v-app>
  <v-navigation-drawer app v-model="drawer"></v-navigation-drawer> 
  <v-app-bar app dark color="primary">
    <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
    <v-spacer></v-spacer>
    <v-toolbar-items class="hidden-sm-and-down">
       <v-btn>
<v-icon
start
icon="mdi-cake-variant"
></v-icon>Вход</v-btn>
       <v-btn>Регистрация</v-btn> 
       <v-btn>Меню</v-btn>
    </v-toolbar-items>
  </v-app-bar>
  <v-content>
    <router-view></router-view> 
  </v-content>
  </v-app>
</template>



<script>
export default {
data() {
    return {
      drawer: false,
    }
  }
}
</script>
