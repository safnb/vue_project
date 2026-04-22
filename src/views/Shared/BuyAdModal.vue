<template>
  <v-dialog
    v-model="modal"
    width="400px"
  >
    <template v-slot:activator="{ props }">
      <v-btn
        v-bind="props"
        color="warning"
      >
        Buy
      </v-btn>
    </template>

    <v-card class="pa-3">
      <v-row justify="center">
        <v-col cols="12">
          <v-card-title>
            <h1 class="text--primary">Buy It</h1>
          </v-card-title>
        </v-col>
      </v-row>

      <v-row justify="center">
        <v-col cols="12">
          <v-card-text>
            <p>Are you sure you want to buy:</p>
            <h3 class="mt-2 mb-2">{{ ad ? ad.title : 'this item' }}</h3>
            <p class="text--secondary">Price: Ask the seller</p>
          </v-card-text>
        </v-col>
      </v-row>

      <v-row justify="center">
        <v-col cols="12">
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn @click="modal = false">Cancel</v-btn>
            <v-btn 
              color="success" 
              @click="confirmPurchase"
              :loading="loading"
            >
              Buy It
            </v-btn>
          </v-card-actions>
        </v-col>
      </v-row>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'BuyAdModal',
  props: ['ad'],
  data() {
    return {
      modal: false,
      loading: false
    }
  },
  methods: {
    confirmPurchase() {
      this.loading = true
      
      // Имитация процесса покупки
      setTimeout(() => {
        this.loading = false
        this.modal = false
        
        // Показываем уведомление об успешной покупке
        alert(`You have successfully purchased: ${this.ad ? this.ad.title : 'item'}`)
        
        // Можно также вызвать action в store
        // this.$store.dispatch('buyAd', this.ad)
      }, 1500)
    }
  }
}
</script>

<style scoped>
.v-card {
  border-radius: 12px;
}
</style>