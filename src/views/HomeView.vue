<script setup>
import ProductList from '@/components/ProductList.vue';
import { computed, onMounted } from 'vue';
import { useStore } from 'vuex';

const store = useStore()

// products store
const loading = computed(() => store.state.products.loading)
const error = computed(() => store.state.products.error)

// filtros store
const precioMin = computed(() => store.state.filtros.precioMin)
const precioMax = computed(() => store.state.filtros.precioMax)
const productosFiltrados = computed(() => store.getters['filtros/productosFiltrados'])

// Definir categorías únicas de forma dinámica a partir del array de productos del store
const categorias = computed(() => store.getters['products/categoriasUnicas'])
// agrega categoría 'Todos' para que no haga filtro por categoria
const categoriasItems = computed(() => [
  { title: 'todos', value: null },
  ...categorias.value.map(categoria => ({ title: categoria, value: categoria }))
])

// Manejadores al cambiar filtros en barra de filtros
const onCategoria = (value) => store.commit('filtros/SET_CATEGORIA', value || null)
const onPrecioMin = (value) => store.commit('filtros/SET_PRECIO_MIN', Number(value))
const onPrecioMax = (value) => {
  value > 0 ? store.commit('filtros/SET_PRECIO_MAX', Number(value)) : store.commit('filtros/SET_PRECIO_MAX', Math.max(...store.state.products.products.map(prod => prod.price)))
}
const resetFiltros = () => {
  store.commit('filtros/RESET_FILTROS')
  store.commit('filtros/SET_PRECIO_MAX', Math.max(...store.state.products.products.map(prod => prod.price)))
}

// favoritos store
const totalFavoritos = computed(() => store.getters['favoritos/totalFavoritos'])

onMounted(async () => {
  await store.dispatch('products/fetchProducts')
  // Calcular inmediatamente el precio máximo de todos los productos
  store.commit('filtros/SET_PRECIO_MAX', Math.max(...store.state.products.products.map(prod => prod.price)))
})
</script>

<template>
  <h1>Home</h1>
  <v-row class="align-center mb-4">
    <!-- Filtro por categoría -->
    <v-col cols="12" md="3">
      <v-select class="text-capitalize" label="Categoría" :items="categoriasItems" item-title="title" item-value="value"
        @update:modelValue="onCategoria" hide-details data-cy="category-filter"></v-select>
    </v-col>
    <!-- Filtro precio mínimo -->
    <v-col cols="12" md="3">
      <v-number-input label="Precio mín:" :min="0" hide-details :model-value="precioMin"
        @update:model-value="onPrecioMin">
      </v-number-input>
    </v-col>
    <!-- Filtro precio máximo -->
    <v-col cols="12" md="3">
      <v-number-input label="Precio máx." :min="0" hide-details :model-value="precioMax"
        @update:model-value="onPrecioMax">
      </v-number-input>
    </v-col>
    <v-col cols="12" md="3">
      <v-btn text="Limpiar Filtros" block @click="resetFiltros"></v-btn>
    </v-col>
  </v-row>

  <p>Favoritos: {{ totalFavoritos }}</p>

  <div v-if="loading">Cargando productos...</div>
  <div v-else-if="error" class="text-red" data-test="error-msg">{{ error }}</div>
  <ProductList v-else :products="productosFiltrados" />
</template>
