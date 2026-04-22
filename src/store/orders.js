export default {
  state: {
    orders: [
      {
        id: "123",
        name: "Kostya",
        phone: "+7(978)000-00-05",
        adId: "1",
        userId: "1",
        done: true
      },
      {
        id: "124",
        name: "Anna",
        phone: "+7(978)000-00-06",
        adId: "2",
        userId: "1",
        done: false
      },
      {
        id: "125",
        name: "Maria",
        phone: "+7(978)000-00-07",
        adId: "3",
        userId: "1",
        done: false
      },
      {
        id: "126",
        name: "Petr",
        phone: "+7(978)000-00-08",
        adId: "4",
        userId: "1",
        done: true
      }
    ]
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
    },
    updateOrderStatus(state, { orderId, done }) {
      const order = state.orders.find(o => o.id === orderId)
      if (order) {
        order.done = done
      }
    }
  },
  actions: {
    async createOrder({ commit }, payload) {
      commit('clearError', null, { root: true })
      commit('setLoading', true, { root: true })
      
      let isRequestOk = true
      let promise = new Promise((resolve) => {
        setTimeout(() => resolve('Done'), 1000)
      })
      
      if (isRequestOk) {
        await promise.then(() => {
          commit('createOrder', payload)
          commit('setLoading', false, { root: true })
        })
      } else {
        await promise.then(() => {
          commit('setLoading', false, { root: true })
          commit('setError', 'Ошибка создания заказа', { root: true })
          throw new Error('Упс... Ошибка создания заказа')
        })
      }
    },
    
    async updateOrderStatus({ commit }, { orderId, done }) {
      commit('clearError', null, { root: true })
      commit('setLoading', true, { root: true })
      
      let isRequestOk = true
      let promise = new Promise((resolve) => {
        setTimeout(() => resolve('Done'), 500)
      })
      
      if (isRequestOk) {
        await promise.then(() => {
          commit('updateOrderStatus', { orderId, done })
          commit('setLoading', false, { root: true })
        })
      } else {
        await promise.then(() => {
          commit('setLoading', false, { root: true })
          commit('setError', 'Ошибка обновления статуса заказа', { root: true })
          throw new Error('Упс... Ошибка обновления статуса заказа')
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
    },
    orderById(state) {
      return (id) => {
        return state.orders.find(order => order.id === id)
      }
    }
  }
}