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
    }
  },
  actions: {
    async createAd({ commit, getters }, payload) {
      // Генерируем уникальный id
      payload.id = Math.random()
      
      // Добавляем userId залогиненного пользователя
      payload.userId = getters.user != null ? getters.user.id : '1'
      
      // Очищаем ошибку
      commit('clearError', null, { root: true })
      
      // Запускаем лоудер
      commit('setLoading', true, { root: true })
      
      // Имитация запроса к серверу
      let isRequestOk = true  // Для теста успешного создания
      // let isRequestOk = false  // Для теста ошибки
      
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
    myAds(state, getters) {
      // Возвращаем только объявления текущего пользователя
      if (getters.user) {
        return state.ads.filter(ad => ad.userId === getters.user.id)
      }
      return state.ads
    },
    adById(state) {
      return (id) => {
        return state.ads.find(ad => ad.id == id)
      }
    }
  }
}