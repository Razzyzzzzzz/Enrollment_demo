<script setup>
defineProps({ program: Object, detailed: Boolean })
</script>
<template>
  <article class="card flex flex-col border-t-4 border-t-gold">
    <div class="flex items-center justify-between"><span class="rounded bg-navy px-2 py-1 text-sm font-bold text-white">{{ program.code }}</span><span class="demo-tag">Demo data</span></div>
    <h3 class="mt-3 text-lg font-bold">{{ program.name }}</h3>
    <p class="mt-1 text-sm text-slate-600">{{ program.desc }}</p>
    <div v-if="detailed" class="mt-3 text-sm"><p class="font-semibold text-navy">Career opportunities</p><ul class="ml-4 list-disc text-slate-600"><li v-for="c in program.careers" :key="c">{{ c }}</li></ul></div>
  </article>
</template>
