export default {
  state: {
    ads: [
      {
        title: "Война и мир",
        desc: "Лев Толстой",
        promo: true,
        src: "https://i.pinimg.com/736x/34/0b/a2/340ba2927814e87228102badc1a71b35.jpg",
        id: "1",
        userId: "1"
      },
      {
        title: "Преступление и наказание",
        desc: "Федор Достоевский",
        promo: true,
        src: "https://i.pinimg.com/1200x/2e/15/c9/2e15c9722082fc3c417639b9b97bc6c1.jpg",
        id: "2",
        userId: "1"
      },
      {
        title: "Мастер и Маргарита",
        desc: "Михаил Булгаков",
        promo: true,
        src: "https://i.pinimg.com/736x/6f/d3/0c/6fd30c7b0937384bdb1e91310b03fdc8.jpg",
        id: "3",
        userId: "1"
      },
      {
        title: "Анна Каренина",
        desc: "Лев Толстой",
        promo: true,
        src: "https://i.pinimg.com/736x/c6/03/26/c603264efe22c1e7c6f9829ccf1f0058.jpg",
        id: "4",
        userId: "1"
      },
      {
        title: "1984",
        desc: "Джордж Оруэлл",
        promo: false,
        src: "https://i.pinimg.com/1200x/ec/5a/52/ec5a528e0407629eff1d0ce7e7638a9b.jpg",
        id: "5",
        userId: "2"
      },
      {
        title: "Гарри Поттер",
        desc: "Джоан Роулинг",
        promo: false,
        src: "https://i.pinimg.com/1200x/09/43/c1/0943c1e5fa81f1703ff87018b8c397ff.jpg",
        id: "6",
        userId: "2"
      }
    ]
  },
  mutations: {
    createAd(state, payload) {
      state.ads.push(payload)
    },
    loadAds(state, payload) {
      state.ads = payload
    },
    updateAd(state, { title, desc, id }) {
      const ad = state.ads.find(a => {
        return a.id === id
      })
      if (ad) {
        ad.title = title
        ad.desc = desc
      }
    }
  },
  actions: {
    async createAd({ commit, rootGetters }, payload) {
      payload.id = Math.random()
      const currentUser = rootGetters.user
      payload.userId = currentUser != null ? currentUser.id : '1'
      
      commit('clearError', null, { root: true })
      commit('setLoading', true, { root: true })
      
      let isRequestOk = true
      let promise = new Promise((resolve) => {
        setTimeout(() => resolve('Done'), 3000)
      })
      
      if (isRequestOk) {
        await promise.then(() => {
          commit('createAd', payload)
          commit('setLoading', false, { root: true })
        })
      } else {
        await promise.then(() => {
          commit('setLoading', false, { root: true })
          commit('setError', 'Ошибка создания объявления', { root: true })
          throw new Error('Упс... Ошибка создания объявления')
        })
      }
    },
    
    async updateAd({ commit }, { title, desc, id }) {
      commit('clearError', null, { root: true })
      commit('setLoading', true, { root: true })
      
      let isRequestOk = true
      let promise = new Promise((resolve) => {
        resolve('Done')
      })
      
      if (isRequestOk) {
        await promise.then(() => {
          commit('updateAd', { title, desc, id })
          commit('setLoading', false, { root: true })
        })
      } else {
        await promise.then(() => {
          commit('setLoading', false, { root: true })
          commit('setError', 'Ошибка редактирования объявления', { root: true })
          throw new Error('Упс... Ошибка редактирования объявления')
        })
      }
    }
  },
  getters: {
    ads(state) {
      return state.ads
    },
    promoAds(state) {
      return state.ads.filter(ad => {
        return ad.promo
      })
    },
    myAds(state, getters, rootState, rootGetters) {
      const currentUser = rootGetters.user
      
      // ВРЕМЕННО: показываем все объявления для теста
      // Если хотите видеть только свои объявления - раскомментируйте код ниже и закомментируйте return state.ads
      return state.ads
      
      // ОРИГИНАЛЬНЫЙ КОД (раскомментировать когда заработает авторизация):
      // if (currentUser) {
      //   return state.ads.filter(ad => ad.userId === currentUser.id)
      // }
      // return []
    },
    adById(state) {
      return (id) => {
        return state.ads.find(ad => ad.id == id)
      }
    }
  }
}