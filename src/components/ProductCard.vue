<script setup>
import { computed, defineProps, ref } from 'vue';
import { useStore } from 'vuex';

const store = useStore()

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const esFavorito = computed(() => store.getters['favoritos/esFavorito'](props.product._id))

const toggleFavorito = () => {
  store.dispatch('favoritos/toggleFavorito', props.product)
}
</script>

<template>
  <v-card variant="text">
    <v-img :src="props.product.image" height="200px" cover>
      <v-toolbar color="transparent">
        <template #append>
          <v-btn :icon="esFavorito ? 'mdi-heart' : 'mdi-heart-outline'" @click="toggleFavorito"
            :color="esFavorito ? 'red' : 'gray'"></v-btn>
        </template>
      </v-toolbar>
    </v-img>
    <v-card-item>
      <v-card-subtitle class="text-green font-weight-black">
        ${{ props.product.price }}
      </v-card-subtitle>
      <v-card-title class="text-body-medium font-weight-light">
        {{ props.product.title }} - {{ props.product.brand }}
      </v-card-title>
    </v-card-item>
    <v-card-text class="font-weight-thin text-medium-emphasis">
      {{ props.product.category }} - {{ props.product.type }}
    </v-card-text>
  </v-card>
</template>

<style scoped></style>