import { reactive } from 'vue'

export const cartStore = reactive({
  items: [],
  
  get totalItems() {
    return this.items.reduce((total, item) => total + item.quantity, 0)
  },
  
  get totalPrice() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0)
  },
  
  addItem(product) {
    const existingItem = this.items.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      this.items.push({
        ...product,
        quantity: 1
      })
    }
    this.saveToLocalStorage()
  },
  
  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId)
    this.saveToLocalStorage()
  },
  
  updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      this.removeItem(productId)
      return
    }
    const item = this.items.find(item => item.id === productId)
    if (item) {
      item.quantity = newQuantity
      this.saveToLocalStorage()
    }
  },
  
  saveToLocalStorage() {
    try {
      localStorage.setItem('cart', JSON.stringify(this.items))
    } catch (e) {
      console.log('LocalStorage not supported')
    }
  },
  
  loadFromLocalStorage() {
    try {
      const saved = localStorage.getItem('cart')
      if (saved) {
        this.items = JSON.parse(saved)
      }
    } catch (e) {
      console.log('LocalStorage not supported')
    }
  }
})