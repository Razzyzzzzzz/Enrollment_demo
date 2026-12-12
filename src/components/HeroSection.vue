<script setup>
import logo from '../assets/logo.jpg'
// Replace the gradient with a real campus photo: add src/assets/campus.jpg and set it as a CSS background.
</script>
<template>
  <section class="bg-gradient-to-br from-navy-dark via-navy to-blue-700 text-white">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
      <div>
        <h1 class="font-serif text-4xl font-bold !text-white md:text-6xl">Your Future Starts Here.</h1>
        <p class="mt-5 max-w-xl text-lg text-white/85">Discover your potential and prepare for your future with the Senior High School Department of DepEd Bajet-Castillo High School.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink to="/academics" class="btn-gold">Explore Programs</RouterLink>
          <RouterLink to="/enrollment" class="btn-ghost">Start Enrollment</RouterLink>
        </div>
      </div>
      <div class="flex justify-center"><img :src="logo" alt="Bajet-Castillo High School seal" class="h-56 w-56 rounded-full bg-white p-2 shadow-2xl ring-4 ring-gold md:h-72 md:w-72" /></div>
    </div>
  </section>
</template>
