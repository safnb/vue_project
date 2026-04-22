<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="mt-5">
          <v-img
            height="400px"
            :src="ad.src"
            cover
          ></v-img>
          
          <v-card-text>
            <h1 class="text--primary mb-3">{{ ad.title }}</h1>
            <p><strong>Автор / Продавец:</strong> {{ ad.desc }}</p>
            
            <v-divider class="my-3"></v-divider>
            
            <p>Здесь будет подробное описание товара или услуги. Вы можете указать 
            все важные детали: состояние, год выпуска, особенности, преимущества 
            и любую другую полезную информацию для покупателя.</p>
          </v-card-text>
          
          <v-card-actions>
            <v-spacer></v-spacer>
            <EditAdModal />
            <v-btn class="success" color="green">Buy</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import EditAdModal from './EditAdModal.vue'

export default {
  props: ['id'],
  components: {
    EditAdModal
  },
  computed: {
    ad() {
      return this.$store.getters.adById(this.id)
    }
  }
}
</script>