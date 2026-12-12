<script setup>
import { Check } from 'lucide-vue-next'
defineProps({ steps: Array, current: Number })
</script>
<template>
  <ol class="flex items-center gap-2" aria-label="Enrollment progress">
    <li v-for="(s, i) in steps" :key="s" class="flex flex-1 flex-col items-center gap-1 text-center text-xs sm:text-sm" :aria-current="i === current ? 'step' : null">
      <span class="grid h-9 w-9 place-items-center rounded-full font-bold" :class="i < current ? 'bg-navy text-white' : i === current ? 'bg-gold text-navy-dark' : 'bg-slate-200 text-slate-500'"><Check v-if="i < current" class="h-4 w-4" /><template v-else>{{ i + 1 }}</template></span>
      <span :class="i === current ? 'font-semibold text-navy' : 'text-slate-500'">{{ s }}</span>
    </li>
  </ol>
</template>
