<script setup>
import { fmt } from '../data/announcements'
defineProps({ item: Object })
</script>
<template>
  <article class="card flex flex-col">
    <div class="flex items-center justify-between text-xs"><span class="rounded bg-navy-soft px-2 py-1 font-semibold text-navy">{{ item.category }}</span><time :datetime="item.date" class="text-slate-500">{{ fmt(item.date) }}</time></div>
    <h3 class="mt-3 text-lg font-bold">{{ item.title }}</h3>
    <p class="mt-1 line-clamp-2 text-sm text-slate-600">{{ item.body }}</p>
    <RouterLink :to="{ name: 'announcement', params: { id: item.id } }" class="mt-4 text-sm font-semibold text-navy hover:underline">Read more</RouterLink>
    <span class="demo-tag mt-3 w-fit">Sample announcement</span>
  </article>
</template>
