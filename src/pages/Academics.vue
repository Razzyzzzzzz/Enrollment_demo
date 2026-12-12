<script setup>
import ProgramCard from '../components/ProgramCard.vue'
import { programs } from '../data/programs'
</script>
<template>
  <section class="section">
    <h1 class="text-4xl font-bold">Academics</h1>
    <p class="mt-2 text-slate-600">Available strands <span class="demo-tag">Demo data — replace with verified offerings</span></p>
    <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><ProgramCard v-for="p in programs" :key="p.id" :program="p" detailed /></div>
    <div class="mt-10 rounded-xl bg-navy p-8 text-white"><h2 class="!text-white text-2xl font-bold">Found a strand that fits?</h2><RouterLink to="/enrollment" class="btn-gold mt-4">Start Enrollment</RouterLink></div>
  </section>
</template>
