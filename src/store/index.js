import { createStore } from 'vuex'
import ads from './ads'
import user from './user'
import shared from './shared'
import orders from './orders' 
import order from './order' 


const store = createStore({
  modules: {
    ads, user, shared, orders, order
  }
})

export default store