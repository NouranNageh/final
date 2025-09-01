<template>
  <div class="row">
    <div class="col-lg-8 mx-auto text-center">
      <div class="jumbotron bg-light p-5 rounded">
        <h1 class="display-4">Welcome to Vue Shop!</h1>
        <p class="lead">Your one-stop destination for amazing products at great prices.</p>
        <hr class="my-4">
        <p>Explore our wide range of products, from electronics to clothing and everything in between.</p>
        <router-link to="/products" class="btn btn-primary btn-lg">Shop Now</router-link>
      </div>
    </div>
  </div>
  <div class="row mt-5">
    <div class="col-md-4">
      <div class="card h-100">
        <div class="card-body text-center">
          <h5 class="card-title">🚚 Free Shipping</h5>
          <p class="card-text">Free shipping on all orders over $50</p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card h-100">
        <div class="card-body text-center">
          <h5 class="card-title">🔒 Secure Payment</h5>
          <p class="card-text">Your payment information is safe with us</p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card h-100">
        <div class="card-body text-center">
          <h5 class="card-title">↩️ Easy Returns</h5>
          <p class="card-text">30-day return policy on all items</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>