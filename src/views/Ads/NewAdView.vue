<template>
  <v-container>
    <v-row>
      <v-col cols="8" offset="2">
        <h1 class="text--secondary mb-3 mt-3">Create Ad</h1>

        <v-form v-model="valid" ref="form" validation>
          <v-text-field
            name="title"
            label="Ad Title"
            type="text"
            v-model="title"
            :rules="[(v) => !!v || 'Title is required']"
          >
          </v-text-field>
          
          <v-textarea
            name="description"
            label="Ad Description"
            type="text"
            v-model="description"
            :rules="[(v) => !!v || 'Description is required']"
            class="mb-3"
          ></v-textarea>
        </v-form>

        <v-row>
          <v-col cols="8">
            <v-btn class="mt-3" color="warning">
              Upload
              <v-icon right dark>mdi-cloud-upload</v-icon>
            </v-btn>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="8">
            <img
              src="https://i.pinimg.com/1200x/2e/15/c9/2e15c9722082fc3c417639b9b97bc6c1.jpg"
              height="150"
              class="mt-3"
            />
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="8">
            <v-switch v-model="promo" label="Ad to Promo?"></v-switch>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="8">
            <v-spacer></v-spacer>
            <v-btn
              color="success"
              @click="createAd"
              :loading="loading"
              :disabled="!valid || loading"
            >
              Create Ad
            </v-btn>
          </v-col>
        </v-row>

      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      valid: false,
      title: "",
      description: "",
      promo: true,
      loading: false
    }
  },
  methods: {
    createAd() {
      if (this.$refs.form.validate()) {
        const ad = {
          title: this.title,
          desc: this.description,
          promo: this.promo,
          src: "https://i.pinimg.com/736x/34/0b/a2/340ba2927814e87228102badc1a71b35.jpg"
        }
        console.log('Создано объявление:', ad)
      }
    }
  }
}
</script>