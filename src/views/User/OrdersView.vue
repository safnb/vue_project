<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text--secondary mb-3 mt-3">Orders</h1>
        
        <v-alert 
          v-if="!orders || orders.length === 0" 
          type="info" 
          class="mb-3"
        >
          No orders yet. Create your first order!
        </v-alert>
        
        <v-list subheader two-line flat>
          <v-list-item 
            v-for="order in orders" 
            :key="order.id"
          >
            <v-list-item-title>{{ order.name }}</v-list-item-title>
            <v-list-item-subtitle>{{ order.phone }} - Ad ID: {{ order.adId }}</v-list-item-subtitle>
            
            <template v-slot:append>
              <v-chip :color="order.done ? 'success' : 'warning'" small>
                {{ order.done ? 'Done' : 'Pending' }}
              </v-chip>
            </template>
          </v-list-item>
        </v-list>
        
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'OrdersView',
  computed: {
    orders() {
      return this.$store.getters.orders
    }
  },
  mounted() {
    console.log('Orders from store:', this.orders)
  }
}
</script>