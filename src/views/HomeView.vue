<template>
  <div>
    <!-- Первый контейнер - Carousel -->
    <v-container>
      <v-row justify="center">
        <v-col cols="12" xs="12">
          <h1>Карусель</h1>
        </v-col>
      </v-row>
    </v-container>

    <!-- Второй контейнер - Grid -->
    <v-container>
      <v-row justify="center">
        <v-col cols="12" xs="12">
          <h1>Сетка товаров</h1>
        </v-col>
      </v-row>
    </v-container>

    <!-- Третий контейнер - Карточка -->
    <v-container>
      <v-row justify="center">
        <v-col cols="12" xs="12">
          <v-card>
            <v-img height="200px"></v-img>
            <v-card-title primary-title>
              <div>
                <h3 class="headline mb0">Здесь будет заголовок</h3>
                <div>Здесь будет описание</div>
              </div>
            </v-card-title>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn text>Открыть</v-btn>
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
          title: "First",
          desc: "First Desc",
          promo: true,
          src: "https://cdn.vuetifyjs.com/images/carousel/squirrel.jpg",
          id: "1"
        },
        {
          title: "Second",
          desc: "Second Desc",
          promo: true,
          src: "https://cdn.vuetifyjs.com/images/carousel/sky.jpg",
          id: "2"
        },
        {
          title: "Third",
          desc: "Third Desc",
          promo: true,
          src: "https://cdn.vuetifyjs.com/images/carousel/bird.jpg",
          id: "3"
        },
        {
          title: "Fourth",
          desc: "Fourth Desc",
          promo: true,
          src: "https://cdn.vuetifyjs.com/images/carousel/planet.jpg",
          id: "4"
        }
      ]
    }
  }
}
</script>