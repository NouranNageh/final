<template>
  <div>
    <h2 class="mb-4">Shopping Cart</h2>
    
    <div v-if="cartStore.items.length === 0" class="text-center">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">Your cart is empty</h5>
          <p class="card-text">Start shopping to add items to your cart!</p>
          <router-link to="/products" class="btn btn-primary">Continue Shopping</router-link>
        </div>
      </div>
    </div>

    <div v-else>
      <!-- Cart Items -->
      <div class="row">
        <div class="col-lg-8">
          <div v-for="item in cartStore.items" :key="item.id" class="card mb-3">
            <div class="card-body">
              <div class="row align-items-center">
                <div class="col-md-2">
                  <img :src="item.image" class="img-fluid rounded" :alt="item.title" style="max-height: 80px; object-fit: contain;">
                </div>
                <div class="col-md-4">
                  <h6 class="card-title">{{ item.title }}</h6>
                  <p class="text-muted small">{{ item.category }}</p>
                </div>
                <div class="col-md-2">
                  <span class="fw-bold">${{ item.price.toFixed(2) }}</span>
                </div>
                <div class="col-md-3">
                  <div class="input-group input-group-sm">
                    <button @click="updateQuantity(item.id, -1)" class="btn btn-outline-secondary" type="button">-</button>
                    <input type="text" class="form-control text-center" :value="item.quantity" readonly>
                    <button @click="updateQuantity(item.id, 1)" class="btn btn-outline-secondary" type="button">+</button>
                  </div>
                </div>
                <div class="col-md-1">
                  <button @click="removeItem(item.id)" class="btn btn-outline-danger btn-sm">
                    ✕
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Cart Summary -->
        <div class="col-lg-4">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">Order Summary</h5>
            </div>
            <div class="card-body">
              <div class="d-flex justify-content-between mb-2">
                <span>Items ({{ cartStore.totalItems }})</span>
                <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span class="text-success">Free</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              <button class="btn btn-primary w-100 mt-3">Proceed to Checkout</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { cartStore } from '@/stores/cart'

export default {
  name: 'Cart',
  setup() {
    const updateQuantity = (productId, change) => {
      const item = cartStore.items.find(item => item.id === productId)
      if (item) {
        cartStore.updateQuantity(productId, item.quantity + change)
      }
    }

    const removeItem = (productId) => {
      cartStore.removeItem(productId)
    }

    return {
      cartStore,
      updateQuantity,
      removeItem
    }
  }
}
</script>