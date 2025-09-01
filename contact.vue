<template>
  <div class="row">
    <div class="col-lg-6 mx-auto">
      <h2 class="mb-4">Contact Us</h2>
      
      <!-- Success Message -->
      <div v-if="showSuccess" class="alert alert-success">
        <strong>Thank you for contacting us!</strong> We'll get back to you soon.
      </div>

      <div class="card">
        <div class="card-body">
          <form @submit.prevent="submitForm">
            <!-- Name Field -->
            <div class="mb-3">
              <label for="name" class="form-label">Name *</label>
              <input 
                type="text" 
                class="form-control" 
                :class="{ 'is-invalid': errors.name }"
                id="name" 
                v-model="form.name"
                placeholder="Enter your full name"
              >
              <div v-if="errors.name" class="invalid-feedback">
                {{ errors.name }}
              </div>
            </div>

            <!-- Email Field -->
            <div class="mb-3">
              <label for="email" class="form-label">Email *</label>
              <input 
                type="email" 
                class="form-control"
                :class="{ 'is-invalid': errors.email }"
                id="email" 
                v-model="form.email"
                placeholder="Enter your email address"
              >
              <div v-if="errors.email" class="invalid-feedback">
                {{ errors.email }}
              </div>
            </div>

            <!-- Message Field -->
            <div class="mb-3">
              <label for="message" class="form-label">Message *</label>
              <textarea 
                class="form-control"
                :class="{ 'is-invalid': errors.message }"
                id="message" 
                rows="5" 
                v-model="form.message"
                placeholder="Enter your message"
              ></textarea>
              <div v-if="errors.message" class="invalid-feedback">
                {{ errors.message }}
              </div>
            </div>

            <button type="submit" class="btn btn-primary w-100">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'

export default {
  name: 'Contact',
  setup() {
    const form = reactive({
      name: '',
      email: '',
      message: ''
    })

    const errors = reactive({
      name: '',
      email: '',
      message: ''
    })

    const showSuccess = ref(false)

    const validateForm = () => {
      // Reset errors
      errors.name = ''
      errors.email = ''
      errors.message = ''
      
      let isValid = true

      if (!form.name.trim()) {
        errors.name = 'Name is required'
        isValid = false
      }

      if (!form.email.trim()) {
        errors.email = 'Email is required'
        isValid = false
      } else if (!form.email.includes('@')) {
        errors.email = 'Please enter a valid email address'
        isValid = false
      }

      if (!form.message.trim()) {
        errors.message = 'Message is required'
        isValid = false
      }

      return isValid
    }

    const submitForm = () => {
      if (validateForm()) {
        showSuccess.value = true
        // Reset form
        form.name = ''
        form.email = ''
        form.message = ''
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          showSuccess.value = false
        }, 5000)
      }
    }

    return {
      form,
      errors,
      showSuccess,
      submitForm
    }
  }
}
</script>