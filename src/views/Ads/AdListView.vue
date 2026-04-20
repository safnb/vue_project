<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text--secondary mb-3 mt-3">My ads</h1>
        
        <v-card v-for="ad in ads" :key="ad.id" class="mb-3" max-width="1000">
          <v-row>
            <v-col xs="4">
              <v-img :src="ad.src" height="175px" cover>
              </v-img>
            </v-col>

            <v-col xs="8">
              <h2 class="text--primary">{{ ad.title }}</h2>
              <p style="height: 85px; overflow: hidden; text-overflow: ellipsis;">{{ ad.desc }}</p>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="primary" variant="text" :to="'/ad/' + ad.id">
                  Open
                </v-btn>
              </v-card-actions>
            </v-col>
          </v-row>
        </v-card>
        
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      ads: []
    }
  },
  created() {
    this.loadAds();
  },
  methods: {
    loadAds() {
      this.ads = [
        {
          title: "First",
          desc: "Трогательная история о четырех сестрах Марч, которые взрослеют, мечтают, влюбляются и преодолевают трудности во времена Гражданской войны в Америке. Книга о семейных ценностях, дружбе, любви и поиске своего места в жизни.",
          promo: true,
          src: "https://i.pinimg.com/736x/34/0b/a2/340ba2927814e87228102badc1a71b35.jpg",
          id: "1"
        },
        {
          title: "Second",
          desc: "Second Desc",
          promo: true,
          src: "https://i.pinimg.com/1200x/2e/15/c9/2e15c9722082fc3c417639b9b97bc6c1.jpg",
          id: "2"
        },
        {
          title: "Third",
          desc: "Third Desc",
          promo: true,
          src: "https://i.pinimg.com/736x/c6/03/26/c603264efe22c1e7c6f9829ccf1f0058.jpg",
          id: "3"
        },
        {
          title: "Fourth",
          desc: "Fourth Desc",
          promo: true,
          src: "https://i.pinimg.com/1200x/ec/5a/52/ec5a528e0407629eff1d0ce7e7638a9b.jpg",
          id: "4"
        }
      ]
    }
  },
  activated() {
    this.loadAds();
  }
}
</script>