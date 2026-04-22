<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="mt-5">
          <v-img
            height="400px"
            :src="ad ? ad.src : 'https://i.pinimg.com/1200x/3f/fe/4a/3ffe4a3e267fb92f41eda4c434599ba8.jpg'"
            cover
          ></v-img>
          
          <v-card-text>
            <h1 class="text--primary mb-3">{{ ad ? ad.title : 'Loading...' }}</h1>
            <p><strong>Автор / Продавец:</strong> {{ ad ? ad.desc : '' }}</p>
            
            <v-divider class="my-3"></v-divider>
            
            <p>Здесь будет подробное описание товара или услуги. Вы можете указать 
            все важные детали: состояние, год выпуска, особенности, преимущества 
            и любую другую полезную информацию для покупателя.</p>
          </v-card-text>
          
          <v-card-actions>
            <v-spacer></v-spacer>
            <modal-dialog :ad="ad" v-if="isOwner"></modal-dialog>
            <!-- Заменяем обычную кнопку Buy на модальное окно -->
            <buy-ad-modal :ad="ad" v-if="ad"></buy-ad-modal>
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
    'modal-dialog': EditAdModal
  },
  computed: {
    ad() {
      const id = this.id
      return this.$store.getters.adById(id)
    },
    isOwner() {
      const currentUser = this.$store.getters.user
      return currentUser && this.ad && this.ad.userId === currentUser.id
    }
  }
}
</script>