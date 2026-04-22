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
        
        <v-card 
          class="mb-3" 
          max-width="1000"
          v-for="order in orders" 
          :key="order.id"
        >
          <v-row>
            <v-col cols="12">
              <v-card-text>
                <p><strong>Order ID:</strong> {{ order.id }}</p>
                <p><strong>Customer Name:</strong> {{ order.name }}</p>
                <p><strong>Phone:</strong> {{ order.phone }}</p>
                <p><strong>Ad ID:</strong> {{ order.adId }}</p>
                <p><strong>User ID:</strong> {{ order.userId }}</p>
                <v-chip :color="order.done ? 'success' : 'warning'">
                  {{ order.done ? 'Completed' : 'Pending' }}
                </v-chip>
              </v-card-text>
            </v-col>
          </v-row>
        </v-card>
        
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'OrdersView',
  computed: {
    orders() {
      // Получаем все заказы из store
      return this.$store.getters.orders
    }
  },
  mounted() {
    console.log('Orders loaded:', this.orders)
  }
}
</script>