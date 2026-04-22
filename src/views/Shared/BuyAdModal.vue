<template>
  <v-dialog
    v-model="modal"
    width="400px"
  >
    <template v-slot:activator="{ props }">
      <v-btn
        v-bind="props"
        color="primary"
      >
        Buy
      </v-btn>
    </template>

    <v-card class="pa-3">
      <v-row justify="center">
        <v-col cols="12">
          <v-card-title>
            <h1 class="text--primary">Do you want to buy it?</h1>
          </v-card-title>
        </v-col>
      </v-row>

      <v-row justify="center">
        <v-col cols="12">
          <v-card-text>
            <v-text-field
              name="name"
              label="Your name"
              type="text"
              v-model="name"
            >
            </v-text-field>
            
            <v-text-field
              name="phone"
              label="Your phone"
              type="text"
              v-model="phone"
            >
            </v-text-field>
          </v-card-text>
        </v-col>
      </v-row>

      <v-row justify="center">
        <v-col cols="12">
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn @click="closeModal">Close</v-btn>
            <v-btn 
              color="success" 
              @click="buyIt"
              :disabled="!name || !phone"
            >
              Buy It!
            </v-btn>
          </v-card-actions>
        </v-col>
      </v-row>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: ['ad'],
  data() {
    return {
      modal: false,
      name: '',
      phone: ''
    }
  },
  methods: {
    closeModal() {
      this.modal = false
      this.name = ''
      this.phone = ''
    },
    buyIt() {
      if (!this.name || !this.phone) {
        alert('Please fill in all fields')
        return
      }
      
      this.modal = false
      alert(`Thank you ${this.name}!\nYou have successfully purchased: ${this.ad.title}\nWe will call you at: ${this.phone}`)
      
      // Очищаем поля после покупки
      this.name = ''
      this.phone = ''
    }
  }
}
</script>

<style scoped>
.v-card {
  border-radius: 12px;
}
</style>