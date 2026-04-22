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
      console.log('Order added to store:', payload)
    },
    clearError(state) {
      // Очистка ошибки
    },
    setError(state, error) {
      console.error('Error:', error)
    }
  },
  actions: {
    async createOrder({ commit }, { name, phone, adId, userId }) {
      let payload = new Order(name, phone, adId, userId, false, Math.random())
      
      console.log('Creating order with payload:', payload)
      commit('clearError')
      
      let isRequestOk = true
      let promise = new Promise(function(resolve) {
        setTimeout(() => resolve('Done'), 3000)
      })
      
      if (isRequestOk) {
        await promise.then(() => {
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
    orders(state, getters, rootState, rootGetters) {
      // Получаем текущего пользователя из корневого геттера
      const currentUser = rootGetters.user
      
      // Если пользователь не залогинен, возвращаем пустой массив
      if (!currentUser) return []
      
      // Фильтруем заказы по userId текущего пользователя
      return state.orders.filter(order => order.userId == currentUser.id)
    }
  }
}