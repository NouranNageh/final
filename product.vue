<template>
  <div>
    <h2 class="mb-4">Our Products</h2>
    
    <!-- Search Bar -->
    <div class="mb-4">
      <div class="input-group">
        <input 
          type="text" 
          class="form-control" 
          placeholder="Search products..." 
          v-model="searchQuery"
        >
        <span class="input-group-text">🔍</span>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <!-- Products Grid -->
    <div v-else class="row">
      <div v-for="product in filteredProducts" :key="product.id" class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100">
          <img :src="product.image" class="card-img-top" :alt="product.title" style="height: 200px; object-fit: contain; padding: 10px;">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ product.title }}</h5>
            <p class="card-text text-muted small">{{ product.category }}</p>
            <p class="card-text flex-grow-1">{{ product.description.substring(0, 100) }}...</p>
            <div class="mt-auto">
              <div class="d-flex justify-content-between align-items-center">
                <span class="h5 text-primary">${{ product.price.toFixed(2) }}</span>
                <button @click="addToCart(product)" class="btn btn-success">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- No Results -->
    <div v-if="!loading && !error && filteredProducts.length === 0" class="text-center">
      <p class="text-muted">No products found matching your search.</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted } from 'vue'
import { cartStore } from '@/stores/cart'

export default {
  name: 'Products',
  setup() {
    const products = ref([])
    const searchQuery = ref('')
    const loading = ref(true)
    const error = ref(null)

    // Mock products data (fallback if API fails)
    const mockProducts = [
      {
        id: 1,
        title: "iPhone 14 Pro",
        price: 999.99,
        description: "Latest iPhone with advanced camera system and powerful A16 chip",
        category: "electronics",
        image: "https://via.placeholder.com/200x200/007bff/ffffff?text=iPhone"
      },
      {
        id: 2,
        title: "Samsung Galaxy Watch",
        price: 299.99,
        description: "Smart watch with fitness tracking and health monitoring features",
        category: "electronics",
        image: "https://via.placeholder.com/200x200/28a745/ffffff?text=Watch"
      },
      {
        id: 3,
        title: "Nike Air Jordan",
        price: 179.99,
        description: "Classic basketball shoes with premium comfort and style",
        category: "shoes",
        image: "https://via.placeholder.com/200x200/dc3545/ffffff?text=Shoes"
      },
      {
        id: 4,
        title: "MacBook Air M2",
        price: 1199.99,
        description: "Ultra-thin laptop with M2 chip for incredible performance",
        category: "electronics",
        image: "https://via.placeholder.com/200x200/6c757d/ffffff?text=MacBook"
      },
      {
        id: 5,
        title: "Sony Headphones",
        price: 249.99,
        description: "Wireless noise-canceling headphones with premium sound quality",
        category: "electronics",
        image: "https://via.placeholder.com/200x200/ffc107/000000?text=Headphones"
      },
      {
        id: 6,
        title: "Designer T-Shirt",
        price: 39.99,
        description: "Premium cotton t-shirt with modern design and comfortable fit",
        category: "clothing",
        image: "https://via.placeholder.com/200x200/17a2b8/ffffff?text=T-Shirt"
      }
    ]

    // Fetch products from API with fallback
    const fetchProducts = async () => {
      try {
        loading.value = true
        const response = await fetch('https://fakestoreapi.com/products')
        if (response.ok) {
          products.value = await response.json()
        } else {
          throw new Error('API failed')
        }
      } catch (err) {
        console.log('Using mock data due to API issues')
        products.value = mockProducts
      } finally {
        loading.value = false
      }
    }

    // Filtered products based on search
    const filteredProducts = computed(() => {
      if (!searchQuery.value) return products.value
      return products.value.filter(product =>
        product.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.value.toLowerCase())
      )
    })

    // Watch search query
    watch(searchQuery, (newQuery) => {
      console.log('Searching for:', newQuery)
    })

    const addToCart = (product) => {
      cartStore.addItem(product)
    }

    onMounted(() => {
      fetchProducts()
    })

    return {
      products,
      searchQuery,
      filteredProducts,
      loading,
      error,
      addToCart
    }
  }
}
</script>