class User {
  constructor(id, email, password) {
    this.id = id
    this.email = email
    this.password = password
  }
}

export default {
  state: {
    user: null
  },
  mutations: {
    setUser(state, payload) {
      console.log(payload)
      state.user = payload
    }
  },
  actions: {
    registerUser({ commit }, { email, password }) {
      // Очищаем предыдущую ошибку
      commit('clearError', null, { root: true })
      
      // Запускаем лоудер
      commit('setLoading', true, { root: true })
      
      // Имитация запроса к серверу (замените на реальный API)
      setTimeout(() => {
        try {
          // Успешная регистрация
          const user = new User(Date.now(), email, password)
          commit('setUser', user)
          commit('setLoading', false, { root: true })
          console.log('Пользователь зарегистрирован:', user)
        } catch (error) {
          // Обработка ошибки
          commit('setLoading', false, { root: true })
          commit('setError', error.message, { root: true })
          throw error
        }
      }, 1000)
    }
  },
  getters: {
    user(state) {
      return state.user
    }
  }
}