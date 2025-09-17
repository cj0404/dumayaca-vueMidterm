<template>
  <div class="about">
   <navbar>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link>
   </navbar>
    <h1>About This Book Search App</h1>
    <p>This application allows users to search for books by their ID and Title. It is built using Vue.js and demonstrates basic data fetching and state management.</p>
    <p>Developed as a midterm project to showcase skills in frontend development.</p>
  </div>

</template>

<style scoped>
.about {
  max-width: 600px;
  margin: 50px auto;
  text-align: center;
}

.about h1 {
  font-size: 2rem;
  color: #34495e;
  margin-bottom: 20px;
}

.about p {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #444;
}
</style>