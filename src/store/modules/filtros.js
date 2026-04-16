export default {
  namespaced: true,
  state: {
    categoria: null,
    precioMin: 0,
    precioMax: 0,
  },
  mutations: {
    SET_CATEGORIA(state, categoria) {
      state.categoria = categoria;
    },
    SET_PRECIO_MIN(state, min) {
      state.precioMin = min;
    },
    SET_PRECIO_MAX(state, max) {
      state.precioMax = max;
    },
    RESET_FILTROS(state) {
      state.categoria = null;
      state.precioMin = 0;
    },
  },

  getters: {
    productosFiltrados(state, _getters, rootState) {
      // rootState para acceder al estado de otro módulo (en este caso 'products')
      return rootState.products.products.filter((product) => {
        const coincideCategoria =
          !state.categoria || product.category === state.categoria;
        const coincidePrecio =
          product.price >= state.precioMin && product.price <= state.precioMax;

        return coincideCategoria && coincidePrecio;
      });
    },
  },
};
