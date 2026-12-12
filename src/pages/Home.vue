<script setup>
import HeroSection from '../components/HeroSection.vue'
import ProgramCard from '../components/ProgramCard.vue'
import AnnouncementCard from '../components/AnnouncementCard.vue'
import { programs } from '../data/programs'
import { announcements } from '../data/announcements'
import { school } from '../data/school'
const steps = ['Check the requirements', 'Fill out the online form', 'Review your details', 'Submit and keep your reference number']
</script>
<template>
  <HeroSection />
  <section class="section">
    <h2 class="text-3xl font-bold">Welcome to Bajet-Castillo Senior High School</h2>
    <p class="mt-3 max-w-3xl text-slate-600">The Senior High School Department helps learners in Pulilan, Bulacan get ready for college, work, or business. <span class="demo-tag">Editable placeholder text</span></p>
  </section>
  <section class="bg-navy-soft"><div class="section">
    <h2 class="text-3xl font-bold">Academic Programs</h2><p class="demo-tag mt-2">Demo strands — not the school's confirmed offerings</p>
    <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><ProgramCard v-for="p in programs.slice(0, 3)" :key="p.id" :program="p" /></div>
    <RouterLink to="/academics" class="btn-navy mt-6">See all strands</RouterLink>
  </div></section>
  <section class="section">
    <h2 class="text-3xl font-bold">Enroll in four steps</h2>
    <div class="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
      <ol class="grid gap-3 sm:grid-cols-2"><li v-for="(s, i) in steps" :key="s" class="card flex items-center gap-3"><span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold font-bold text-navy-dark">{{ i + 1 }}</span>{{ s }}</li></ol>
      <div class="card bg-navy text-white"><p class="text-sm text-white/70">Demo enrollment status</p><p class="mt-1 font-serif text-2xl font-bold">Open for S.Y. {{ school.schoolYear }}</p><p class="mt-2 text-sm text-white/70">Sample status only.</p>
        <div class="mt-4 flex flex-wrap gap-2"><RouterLink to="/enrollment" class="btn-gold">Start Enrollment</RouterLink><RouterLink to="/requirements" class="btn-ghost">Requirements</RouterLink></div></div>
    </div>
  </section>
  <section class="bg-navy-soft"><div class="section">
    <h2 class="text-3xl font-bold">School Updates</h2>
    <div class="mt-6 grid gap-5 md:grid-cols-3"><AnnouncementCard v-for="a in [announcements[0], announcements[2], announcements[4]]" :key="a.id" :item="a" /></div>
  </div></section>
</template>
