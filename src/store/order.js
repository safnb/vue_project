export default {
  state: {
    orders: []  // Инициализируем пустым массивом
  },
  mutations: {
    createOrder(state, payload) {
      const newId = Date.now().toString()
      const order = {
        id: newId,
        ...payload,
        done: false
      }
      state.orders.push(order)
      console.log('Order created:', order)  // Для отладки
    },
    clearError(state) {
      // Очистка ошибки (если нужно)
    },
    setError(state, error) {
      console.error('Error:', error)  // Для отладки
    }
  },
  actions: {
    async createOrder({ commit }, { name, phone, adId, userId }) {
      console.log('Creating order with:')
      console.log('name:', name)
      console.log('phone:', phone)
      console.log('adId:', adId)
      console.log('userId:', userId)
      
      commit('clearError')
      
      // Заглушка запроса
      let isRequestOk = true
      let promise = new Promise(function(resolve) {
        setTimeout(() => resolve('Done'), 3000)  // 3 секунды задержки
      })
      
      if (isRequestOk) {
        await promise.then(() => {
          // Вызываем commit для добавления заказа
          commit('createOrder', { name, phone, adId, userId })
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
    }
  }
}