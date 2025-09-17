import { createRouter, createWebHistory } from 'vue-router'
import Home from '/home/clab2-c4/book-search-midterm/src/pages/Home.vue'
import About from '/home/clab2-c4/book-search-midterm/src/pages/About.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/about', name: 'About', component: About },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router