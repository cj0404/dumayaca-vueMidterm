<template>
  <div class="home">
    <h1>Welcome to Book Search App!</h1>
    <p>Use the BookSearch component to find books by their ID and Title.</p>

    <div class="book-search">
    <h2>Search for a Book</h2>
    <form @submit.prevent="fetchPost" class="search-form">
      <input
        type="number"
        v-model="bookId"
        placeholder="Enter Book ID"
        required
      />
      <input 
        type="text"
        v-model="bookTitle"
        placeholder="Enter Book Title"
        required
      />

      <button type="submit">Search</button>
    </form>

    <div v-if="loading" class="loading">Loading...</div>
    <div v-if="error" style="color: red" class="error">{{ error }}</div>

    <div v-if="book" class="result">
      <h2>{{ book.title }}</h2>
      <p>{{ book.body }}</p>
    </div>
  </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'

const bookId = ref('')
const bookTitle = ref('')
const book = ref(null)
const loading = ref(false)
const error = ref(null)

const fetchPost = async () => {
  if (!bookId.value) {
    error.value = 'Please enter a Book ID (1-100)'
    return
  }
  if (!bookTitle.value) {
    error.value = 'Please enter a Book Title.'
    return
  }

  loading.value = true
  error.value = null
  book.value = null


  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${bookId.value}`)
    if (!response.ok) throw new Error('Book not found')
    // book.value = await response.json()
    book.value = await response.json()
    book.value = {
      title: bookTitle.value,
      body: bookId.value.body
    }

  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

</script>

<style scoped>
.home {
  text-align: center;
  margin-top: 50px;
}

.home h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 15px;
}

.home p {
  font-size: 1.2rem;
  color: #373232;
}
</style>