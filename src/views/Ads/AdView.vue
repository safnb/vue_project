<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="mt-5">
          <v-img
            height="400px"
            src="https://i.pinimg.com/736x/93/90/9c/93909c182aa40bb9e3de2b1010b20261.jpg"
            cover
          ></v-img>
          
          <v-card-text>
            <h1 class="text--primary mb-3">Автор / Продавец</h1>
            <p>
              Здесь будет подробное описание товара или услуги. Вы можете указать 
    все важные детали: состояние, год выпуска, особенности, преимущества 
    и любую другую полезную информацию для покупателя.
            </p>
          </v-card-text>
          
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn class="warning">Edit</v-btn>
            <v-btn class="success">Buy</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
	data () { 
		return {
		} 	
	}
} 
</script>
