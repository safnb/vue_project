<template>
  <div>
    <!-- Первый контейнер - Carousel (только промо) -->
    <v-container>
      <v-row justify="center">
        <v-col cols="12" xs="12">
          <v-carousel>
            <v-carousel-item
              v-for="ad in promoAds"
              :key="ad.id"
              :src="ad.src"
              cover
            >
              <div class="ad-link">
                <v-btn color="error" :to="'/ad/' + ad.id">
                  {{ ad.title }}
                </v-btn>
              </div>
            </v-carousel-item>
          </v-carousel>
        </v-col>
      </v-row>
    </v-container>

    <!-- Второй контейнер - Grid (все объявления) -->
    <v-container>
      <v-row justify="center">
        <v-col cols="12" xs="12">
          <h2 class="text-center mb-4">Все объявления</h2>
        </v-col>
        
        <v-col
          v-for="ad in ads"
          :key="ad.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <v-card>
            <v-img
              :src="ad.src"
              height="200px"
              cover
            ></v-img>
            <v-card-title primary-title>
              <div>
                <h3 class="headline mb0">{{ ad.title }}</h3>
                <div>{{ ad.desc }}</div>
              </div>
            </v-card-title>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn text :to="'/ad/' + ad.id">Открыть</v-btn>
              <v-btn raised color="primary">Купить</v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  data() {
    return {
      ads: [
        {
          title: "Война и мир",
          desc: "Лев Толстой",
          promo: true,
          src: "https://i.pinimg.com/736x/34/0b/a2/340ba2927814e87228102badc1a71b35.jpg",
          id: "1"
        },
        {
          title: "Преступление и наказание",
          desc: "Федор Достоевский",
          promo: true,
          src: "https://i.pinimg.com/1200x/2e/15/c9/2e15c9722082fc3c417639b9b97bc6c1.jpg",
          id: "2"
        },
        {
          title: "Мастер и Маргарита",
          desc: "Михаил Булгаков",
          promo: true,
          src: "https://i.pinimg.com/736x/6f/d3/0c/6fd30c7b0937384bdb1e91310b03fdc8.jpg",
          id: "3"
        },
        {
          title: "Анна Каренина",
          desc: "Лев Толстой",
          promo: true,
          src: "https://i.pinimg.com/736x/c6/03/26/c603264efe22c1e7c6f9829ccf1f0058.jpg",
          id: "4"
        },
        {
          title: "1984",
          desc: "Джордж Оруэлл",
          promo: false,
          src: "https://i.pinimg.com/1200x/ec/5a/52/ec5a528e0407629eff1d0ce7e7638a9b.jpg",
          id: "5"
        },
        {
          title: "Гарри Поттер",
          desc: "Джоан Роулинг",
          promo: false,
          src: "https://i.pinimg.com/1200x/09/43/c1/0943c1e5fa81f1703ff87018b8c397ff.jpg",
          id: "6"
        }
      ]
    }
  },
  computed: {
    promoAds() {
      return this.ads.filter(ad => ad.promo === true)
    }
  }
}
</script>

<style scoped>
.ad-link {
  position: absolute;
  bottom: 50px;
  left: 50%;
  background: rgb(0, 0, 0, 0.5);
  transform: translate(-50%, 0);
  padding: 5px 15px;
  border-top-right-radius: 5px;
  border-top-left-radius: 5px;
}
</style>