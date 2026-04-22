// Вспомогательный класс Order
class Order {
  constructor(name, phone, adId, userId, done = false, id = null) {
    this.name = name
    this.phone = phone
    this.adId = adId
    this.userId = userId
    this.done = done
    this.id = id
  }
}

export default {
  state: {
    orders: []
  },
  mutations: {
    createOrder(state, payload) {
      state.orders.push(payload)
      console.log('Order added to store:', payload)  // Для отладки
    },
    clearError(state) {
      // Очистка ошибки (если нужно)
    },
    setError(state, error) {
      console.error('Error:', error)
    }
  },
  actions: {
    async createOrder({ commit }, { name, phone, adId, userId }) {
      // Создаём экземпляр класса Order
      let payload = new Order(name, phone, adId, userId, false, Math.random())
      
      console.log('Creating order with payload:', payload)
      commit('clearError')
      
      // Заглушка запроса
      let isRequestOk = true
      let promise = new Promise(function(resolve) {
        setTimeout(() => resolve('Done'), 3000)
      })
      
      if (isRequestOk) {
        await promise.then(() => {
          // Вызываем commit для добавления заказа
          commit('createOrder', payload)
        })
      } else {
        await promise.then(() => {
          commit('setError', 'Ошибка создания заказа')
          throw new Error('Упс... Ошибка создания заказа')
        })
      }
    }
  },
  getters: {
    orders(state) {
      return state.orders
    },
    ordersByUserId(state, getters, rootState) {
      const currentUser = rootState.user.user
      if (currentUser) {
        return state.orders.filter(order => order.userId === currentUser.id)
      }
      return []
    }
  }
}