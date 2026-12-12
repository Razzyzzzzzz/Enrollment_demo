<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import AnnouncementCard from '../components/AnnouncementCard.vue'
import { announcements, categories, fmt } from '../data/announcements'
const route = useRoute()
const q = ref(''), cat = ref('All')
const detail = computed(() => announcements.find((a) => a.id === Number(route.params.id)))
const list = computed(() => announcements.filter((a) => (cat.value === 'All' || a.category === cat.value) && (a.title + a.body).toLowerCase().includes(q.value.toLowerCase())))
</script>
<template>
  <section class="section">
    <template v-if="route.params.id">
      <RouterLink to="/announcements" class="text-sm font-semibold text-navy hover:underline">Back to announcements</RouterLink>
      <article v-if="detail" class="mt-4 max-w-3xl">
        <span class="demo-tag">Sample announcement</span>
        <h1 class="mt-3 text-3xl font-bold">{{ detail.title }}</h1>
        <p class="mt-1 text-sm text-slate-500">{{ detail.category }} · {{ fmt(detail.date) }}</p>
        <p class="mt-5 text-slate-700">{{ detail.body }}</p>
      </article>
      <p v-else class="mt-6 text-slate-600">This announcement was not found. Go back to the list to pick another.</p>
    </template>
    <template v-else>
      <h1 class="text-4xl font-bold">Announcements</h1>
      <div class="mt-6 flex flex-col gap-3 sm:flex-row">
        <input v-model="q" class="input sm:max-w-xs" type="search" placeholder="Search announcements" aria-label="Search announcements" />
        <div class="flex flex-wrap gap-2"><button v-for="c in categories" :key="c" class="rounded-full px-4 py-1.5 text-sm font-semibold" :class="cat === c ? 'bg-navy text-white' : 'bg-navy-soft text-navy'" @click="cat = c">{{ c }}</button></div>
      </div>
      <div v-if="list.length" class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><AnnouncementCard v-for="a in list" :key="a.id" :item="a" /></div>
      <p v-else class="mt-10 text-center text-slate-600">No announcements match. Clear the search or choose "All".</p>
    </template>
  </section>
</template>
