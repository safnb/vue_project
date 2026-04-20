import { createRouter, createWebHashHistory } from 'vue-router'  // измените createWebHistory на createWebHashHistory
import HomeView from '../views/HomeView.vue'

import AdView from '../views/Ads/AdView.vue'
import AdListView from '../views/Ads/AdListView.vue'
import NewAdView from '../views/Ads/NewAdView.vue'
import LoginView from '../views/Auth/LoginView.vue'
import RegistrationView from '../views/Auth/RegistrationView.vue'
import OrdersView from '../views/User/OrdersView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: "/ad/:id",
    props: true,
    name: "ad",
    component: AdView
  },
  {
    path: "/list",
    name: "list",
    component: AdListView
  },
  {
    path: "/new",
    name: "newAd",
    component: NewAdView
  },
  {
    path: "/login",
    name: "login",
    component: LoginView
  },
  {
    path: "/registration",
    name: "reg",
    component: RegistrationView
  },
  {
    path: "/orders",
    name: "orders",
    component: OrdersView
  }
]

const router = createRouter({
  history: createWebHashHistory(),  // изменено с createWebHistory
  routes
})

export default router