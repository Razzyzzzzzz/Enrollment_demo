<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
</script>
<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold focus:p-2">Skip to content</a>
    <Navbar />
    <main id="main" class="flex-1"><slot /></main>
    <Footer />
  </div>
</template>
