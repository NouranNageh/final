<template>
  <div id="app">
    <!-- Navigation Bar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <router-link to="/" class="navbar-brand">Vue Shop</router-link>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <router-link to="/" class="nav-link" active-class="active">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/products" class="nav-link" active-class="active">Products</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/about" class="nav-link" active-class="active">About</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/contact" class="nav-link" active-class="active">Contact</router-link>
            </li>
          </ul>
          <router-link to="/cart" class="btn btn-outline-light position-relative">
            Cart
            <span v-if="cartStore.totalItems > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {{ cartStore.totalItems }}
            </span>
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="container my-4">
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
import { onMounted } from 'vue'
import { cartStore } from './stores/cart'

export default {
  name: 'App',
  setup() {
    onMounted(() => {
      cartStore.loadFromLocalStorage()
    })

    return {
      cartStore
    }
  }
}
</script>

<style>
.card-img-top {
  transition: transform 0.2s;
}

.card:hover .card-img-top {
  transform: scale(1.05);
}

.navbar-brand {
  font-weight: bold;
}

.jumbotron {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border: 1px solid #dee2e6;
}
</style>