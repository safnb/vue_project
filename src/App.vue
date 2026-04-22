<template>
  <v-app>
    <v-navigation-drawer app v-model="drawer">
      <v-list-item>
        <v-list-item-content>
          <v-list-item-title class="title">
            Библиотека
          </v-list-item-title>
          <v-list-item-subtitle>
            Учебный проект
          </v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>

      <v-divider></v-divider>

      <v-list dense>
        <v-list-item
          v-for="link in links"
          :key="link.title"
          :to="link.url"
        >
          <template v-slot:prepend>
            <v-icon :icon="link.icon"></v-icon>
          </template>
          <v-list-item-title>{{ link.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app dark color="primary">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
    
      <v-toolbar-title>
        <v-btn text to="/" class="font-weight-bold">
          Главная
        </v-btn>
      </v-toolbar-title>
      
      <v-spacer></v-spacer>
    
      <v-toolbar-items class="hidden-sm-and-down">
        <v-btn
          v-for="link in links"
          :key="'top-' + link.title"
          :to="link.url"
        >
          <v-icon start :icon="link.icon"></v-icon>
          {{ link.title }}
        </v-btn>
      </v-toolbar-items>
    </v-app-bar>

    <v-main>
      <router-view></router-view>
    </v-main>

    <!-- СНЕКБАР ДЛЯ ОТОБРАЖЕНИЯ ОШИБОК -->
    <v-snackbar
      v-model="error"
      multi-line
      :timeout="2000"
      color="primary"
    >
      {{ error }}
      <template v-slot:actions>
        <v-btn
          variant="text"
          @click="closeError"
        >
          Close
        </v-btn>
      </template>
    </v-snackbar>
    
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      drawer: false,
      links: [
        {title: "Все объявления", icon: "mdi-view-list", url: "/list"},
        {title: "Просмотр объявления", icon: "mdi-eye", url: "/ad/1"},
        {title: "Новое объявление", icon: "mdi-note-plus-outline", url: "/new"},
        {title: "Вход", icon: "mdi-login", url: "/login"},
        {title: "Регистрация", icon: "mdi-account-plus", url: "/registration"},
        {title: "Мои заказы", icon: "mdi-bookmark-multiple-outline", url: "/orders"}
      ]
    }
  },
  computed: {
    error() {
      return this.$store.getters.error
    }
  },
  methods: {
    closeError() {
      this.$store.dispatch('clearError')
    }
  }
}
</script>