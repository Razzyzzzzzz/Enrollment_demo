<script setup>
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { nav } from '../data/school'
import logo from '../assets/logo.jpg'
import depedLogo from '../assets/deped-logo_freelogovectors.net_.png'
import bagongPilipinas from '../assets/Logo-Bagong-Pilipinas.png'
const open = ref(false)
</script>
<template>
  <!-- Top identity strip (tablet and desktop only; on phones these logos sit inside the menu) -->
  <div class="no-print hidden border-b border-slate-200 bg-white md:block">
    <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2">
      <img :src="depedLogo" alt="DepEd logo" class="h-9 w-9 object-contain" />
      <img :src="bagongPilipinas" alt="Bagong Pilipinas logo" class="h-9 w-9 object-contain" />
      <span class="h-6 w-px bg-slate-300" aria-hidden="true"></span>
      <p class="text-sm leading-tight text-slate-600">Republic of the Philippines<br /><span class="font-semibold text-navy">Department of Education</span></p>
    </div>
  </div>

  <!-- Main navigation -->
  <header class="no-print sticky top-0 z-40 bg-navy text-white shadow">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 md:py-2.5">
      <RouterLink to="/" class="flex min-w-0 items-center gap-2.5 md:gap-3" @click="open = false">
        <img :src="logo" alt="Bajet-Castillo High School seal" class="h-10 w-10 shrink-0 rounded-full bg-white p-0.5 md:h-12 md:w-12" />
        <span class="min-w-0 leading-tight">
          <span class="block truncate font-serif text-[15px] font-bold md:text-lg">Bajet-Castillo High School</span>
          <span class="block truncate text-[11px] text-gold md:text-xs">Senior High School Department</span>
        </span>
      </RouterLink>

      <nav class="hidden items-center gap-0.5 xl:flex" aria-label="Main">
        <RouterLink v-for="[label, to] in nav" :key="to" :to="to" class="whitespace-nowrap rounded px-2.5 py-2 text-sm hover:bg-white/10" active-class="text-gold font-semibold" :exact-active-class="to === '/' ? 'text-gold font-semibold' : ''">{{ label }}</RouterLink>
        <RouterLink to="/enrollment" class="btn-gold ml-3 whitespace-nowrap !px-4 !py-2 text-sm">Enroll Now</RouterLink>
      </nav>

      <button class="shrink-0 rounded-lg p-2 hover:bg-white/10 xl:hidden" :aria-expanded="open" aria-label="Toggle menu" @click="open = !open">
        <X v-if="open" class="h-6 w-6" /><Menu v-else class="h-6 w-6" />
      </button>
    </div>

    <!-- Mobile / tablet menu -->
    <nav v-if="open" class="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-navy-dark px-4 pb-5 pt-2 xl:hidden" aria-label="Mobile">
      <RouterLink v-for="[label, to] in nav" :key="to" :to="to" class="block rounded-lg px-3 py-3 text-[15px] hover:bg-white/10" active-class="bg-white/10 font-semibold text-gold" :exact-active-class="to === '/' ? 'bg-white/10 font-semibold text-gold' : ''" @click="open = false">{{ label }}</RouterLink>
      <RouterLink to="/enrollment" class="btn-gold mt-3 w-full" @click="open = false">Enroll Now</RouterLink>

      <div class="mt-5 flex items-center gap-3 rounded-lg bg-white p-3 md:hidden">
        <img :src="depedLogo" alt="DepEd logo" class="h-9 w-9 object-contain" />
        <img :src="bagongPilipinas" alt="Bagong Pilipinas logo" class="h-9 w-9 object-contain" />
        <p class="text-xs leading-tight text-slate-600">Republic of the Philippines<br /><span class="font-semibold text-navy">Department of Education</span></p>
      </div>
    </nav>
  </header>
</template>