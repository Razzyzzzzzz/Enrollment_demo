<script setup>
import { MapPin, Phone, Mail } from 'lucide-vue-next'
import { nav, school } from '../data/school'
import logo from '../assets/logo.jpg'
import depedLogo from '../assets/deped-logo_freelogovectors.net_.png'
import bagongPilipinas from '../assets/Logo-Bagong-Pilipinas.png'
</script>
<template>
  <footer class="no-print bg-navy-dark text-white/75">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.3fr_1fr_1.2fr]">
      <!-- School -->
      <div>
        <RouterLink to="/" class="flex items-center gap-3">
          <img :src="logo" alt="Bajet-Castillo High School seal" class="h-14 w-14 shrink-0 rounded-full bg-white p-0.5" />
          <span class="leading-tight">
            <span class="block font-serif text-lg font-bold text-white">Bajet-Castillo High School</span>
            <span class="block text-sm text-gold">Senior High School Department</span>
          </span>
        </RouterLink>
        <p class="mt-4 max-w-xs text-sm leading-relaxed">Preparing learners in Pulilan, Bulacan for college, work, and life.</p>
      </div>

      <!-- Pages -->
      <div>
        <h2 class="mb-3 font-sans text-base font-semibold !text-white">Quick links</h2>
        <ul class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <li v-for="[label, to] in nav" :key="to"><RouterLink :to="to" class="hover:text-gold hover:underline">{{ label }}</RouterLink></li>
        </ul>
      </div>

      <!-- Contact -->
      <div>
        <h2 class="mb-3 font-sans text-base font-semibold !text-white">Contact us</h2>
        <ul class="space-y-3 text-sm">
          <li class="flex gap-3"><MapPin class="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span>{{ school.address }}</span></li>
          <li class="flex gap-3"><Phone class="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span>{{ school.phone }}</span></li>
          <li class="flex gap-3"><Mail class="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span class="break-all">{{ school.email }}</span></li>
        </ul>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs md:flex-row">
        <div class="flex items-center gap-3">
          <span class="flex items-center gap-2 rounded-lg bg-white px-3 py-1.5">
            <img :src="depedLogo" alt="DepEd logo" class="h-8 w-8 object-contain" />
            <img :src="bagongPilipinas" alt="Bagong Pilipinas logo" class="h-8 w-8 object-contain" />
          </span>
          <p class="leading-tight">Republic of the Philippines<br /><span class="font-semibold text-white">Department of Education</span></p>
        </div>
        <p class="text-center md:text-right">© {{ new Date().getFullYear() }} {{ school.name }}.<br class="md:hidden" /> Prototype website. Content is demo unless verified.</p>
      </div>
    </div>
  </footer>
</template>