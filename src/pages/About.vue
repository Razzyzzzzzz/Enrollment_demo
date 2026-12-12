<script setup>
import { computed } from 'vue'
import { Target, Eye, MapPin, GraduationCap, Building2, Image as ImageIcon } from 'lucide-vue-next'
import logo from '../assets/logo.jpg'
import { school } from '../data/school'

// Campus photos: drop .jpg/.png/.webp files into src/assets/gallery/ and they appear here automatically.
const found = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })
const photos = computed(() => Object.values(found))

const facts = [
  { icon: Building2, label: 'Department', value: 'Senior High School' },
  { icon: GraduationCap, label: 'Grade levels', value: 'Grades 11 and 12' },
  { icon: MapPin, label: 'Location', value: 'Longos, Pulilan, Bulacan' }
]
const seal = ['A lit torch at the center', 'The letters BCHS', 'A laurel wreath below the torch', 'The school name around a scalloped edge']
</script>

<template>
  <!-- Page header -->
  <section class="bg-gradient-to-br from-navy-dark via-navy to-blue-700 text-white">
    <div class="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h1 class="font-serif text-4xl font-bold !text-white md:text-5xl">About Us</h1>
      <p class="mt-3 max-w-2xl text-white/85">Get to know {{ school.name }} and its Senior High School Department.</p>
    </div>
  </section>

  <!-- Introduction -->
  <section class="section">
    <div class="grid items-center gap-10 md:grid-cols-[auto_1fr]">
      <img :src="logo" alt="Bajet-Castillo High School seal" class="mx-auto h-52 w-52 rounded-full ring-4 ring-gold md:h-60 md:w-60" />
      <div>
        <h2 class="text-3xl font-bold">Who we are</h2>
        <p class="mt-3 max-w-prose leading-relaxed text-slate-600">{{ school.name }} serves learners in Longos, Pulilan, Bulacan. Its Senior High School Department offers Grades 11 and 12 and helps learners prepare for college, work, or business.</p>
        <p class="demo-tag mt-3">Editable placeholder text</p>
        <dl class="mt-6 grid gap-3 sm:grid-cols-3">
          <div v-for="f in facts" :key="f.label" class="rounded-lg border border-slate-200 p-4">
            <component :is="f.icon" class="h-5 w-5 text-gold-dark" />
            <dt class="mt-2 text-xs text-slate-500">{{ f.label }}</dt>
            <dd class="text-sm font-semibold text-navy">{{ f.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>

  <!-- Mission and vision -->
  <section class="bg-navy-soft">
    <div class="section grid gap-6 md:grid-cols-2">
      <article class="card border-t-4 border-t-gold">
        <Target class="h-8 w-8 text-navy" />
        <h2 class="mt-3 text-2xl font-bold">Mission</h2>
        <p class="mt-2 leading-relaxed text-slate-600">{{ school.mission }}</p>
        <p class="demo-tag mt-4">Demo wording until the official text is provided</p>
      </article>
      <article class="card border-t-4 border-t-gold">
        <Eye class="h-8 w-8 text-navy" />
        <h2 class="mt-3 text-2xl font-bold">Vision</h2>
        <p class="mt-2 leading-relaxed text-slate-600">{{ school.vision }}</p>
        <p class="demo-tag mt-4">Demo wording until the official text is provided</p>
      </article>
    </div>
  </section>

  <!-- School identity -->
  <section class="section">
    <h2 class="text-3xl font-bold">School identity</h2>
    <div class="mt-6 grid gap-6 md:grid-cols-2">
      <div class="card">
        <h3 class="text-lg font-bold">The school seal</h3>
        <ul class="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600"><li v-for="s in seal" :key="s">{{ s }}</li></ul>
        <p class="mt-4 text-sm text-slate-500">The meaning of each symbol will be added once the school provides it.</p>
      </div>
      <div class="card">
        <h3 class="text-lg font-bold">School colors</h3>
        <div class="mt-3 flex gap-3">
          <div class="flex-1"><span class="block h-14 rounded-lg bg-navy"></span><p class="mt-1 text-xs text-slate-600">Navy</p></div>
          <div class="flex-1"><span class="block h-14 rounded-lg bg-gold"></span><p class="mt-1 text-xs text-slate-600">Gold</p></div>
          <div class="flex-1"><span class="block h-14 rounded-lg border border-slate-200 bg-white"></span><p class="mt-1 text-xs text-slate-600">White</p></div>
        </div>
        <p class="mt-4 text-sm text-slate-500">These are the colors used on this website. Replace them if the school has official colors.</p>
      </div>
    </div>
  </section>

  <!-- Gallery -->
  <section class="section pt-0">
    <h2 class="text-3xl font-bold">Campus gallery</h2>
    <div v-if="photos.length" class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
      <img v-for="(p, i) in photos" :key="p" :src="p" :alt="`Campus photo ${i + 1}`" class="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
    </div>
    <template v-else>
      <p class="demo-tag mt-2">No photos yet. Add images to src/assets/gallery/ and they will appear here.</p>
      <div class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
        <div v-for="n in 6" :key="n" class="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-navy/25 bg-navy-soft text-navy/60">
          <ImageIcon class="h-8 w-8" /><span class="text-sm">Campus photo {{ n }}</span>
        </div>
      </div>
    </template>
  </section>

  <!-- CTA -->
  <section class="mx-auto max-w-6xl px-4 pb-14">
    <div class="flex flex-col items-start justify-between gap-4 rounded-xl bg-navy p-8 text-white md:flex-row md:items-center">
      <div><h2 class="font-serif text-2xl font-bold !text-white">Ready to join us?</h2><p class="mt-1 text-white/80">See the strands and start the demo enrollment.</p></div>
      <div class="flex gap-3"><RouterLink to="/academics" class="btn-ghost">View strands</RouterLink><RouterLink to="/enrollment" class="btn-gold">Start Enrollment</RouterLink></div>
    </div>
  </section>
</template>