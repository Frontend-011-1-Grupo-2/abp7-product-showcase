<script setup>
import ProductList from '@/components/ProductList.vue';
import apiClient from '@/api/apiClient';
import { onMounted, ref } from 'vue';

const loading = ref(false)
const error = ref(null)
const products = ref([])

const fetchProducts = async () => {
  try {
    loading.value = true
    const response = await apiClient.get('/products')
    products.value = response.data.data
  } catch (err) {
    error.value = err
  } finally {
    loading.value = false
  }
}

const onCategoria = (value) => console.log(value)

onMounted(() => {
  fetchProducts()
})
</script>

<template>
  <h1>Home</h1>
  <v-row class="align-center mb-4">
    <!-- Filtro por categoría -->
    <v-col cols="12" md="3">
      <v-select class="text-capitalize" label="Categoría" :items="['todos', 'women', 'men', 'kids']" item-title="item"
        item-value="item" @update:modelValue="onCategoria" hide-details></v-select>
    </v-col>
    <!-- Filtro precio mínimo -->
    <v-col cols="12" md="3">
      <v-number-input label="Precio mín:" :min="0" hide-details>
      </v-number-input>
    </v-col>
    <!-- Filtro precio máximo -->
    <v-col cols="12" md="3">
      <v-number-input label="Precio máx." :min="0" hide-details>
      </v-number-input>
    </v-col>
    <v-col cols="12" md="3">
      <v-btn text="Limpiar Filtros" block></v-btn>
    </v-col>
  </v-row>

  <div v-if="loading">Cargando productos...</div>
  <div v-else-if="error" class="text-red">{{ error }}</div>
  <ProductList v-else :products="products" />
</template>
