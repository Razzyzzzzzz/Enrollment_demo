<script setup>
import { ref, reactive, computed } from 'vue'
import { Download, Info } from 'lucide-vue-next'
import { requirementGroups as groups } from '../data/requirements'

const tabs = [{ id: 'all', label: 'All' }, ...groups.map((g) => ({ id: g.id, label: g.short }))]
const active = ref('all')
const shown = computed(() => (active.value === 'all' ? groups : groups.filter((g) => g.id === active.value)))

// Tick-offs live only in this page's memory. Nothing is saved.
const checked = reactive({})
const ready = (g) => g.items.filter((_, i) => checked[`${g.id}:${i}`]).length
</script>

<template>
  <section class="bg-gradient-to-br from-navy-dark via-navy to-blue-700 text-white">
    <div class="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h1 class="font-serif text-4xl font-bold !text-white md:text-5xl">Enrollment Requirements</h1>
      <p class="mt-3 max-w-2xl text-white/85">Find your learner type and tick off each document as you prepare it.</p>
    </div>
  </section>

  <section class="section">
    <div class="flex items-start gap-3 rounded-lg border-l-4 border-gold bg-gold/20 p-4 text-sm text-navy-dark">
      <Info class="mt-0.5 h-5 w-5 shrink-0" />
      <p><strong>Demo checklist.</strong> These are not official school policy. Confirm with the school before preparing documents. Your ticks are not saved and reset when you leave the page.</p>
    </div>

    <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by learner type">
      <button v-for="t in tabs" :key="t.id" type="button" class="rounded-full px-4 py-2 text-sm font-semibold transition" :class="active === t.id ? 'bg-navy text-white' : 'bg-navy-soft text-navy hover:bg-navy/10'" :aria-pressed="active === t.id" @click="active = t.id">{{ t.label }}</button>
    </div>

    <div class="mt-6 grid gap-6 md:grid-cols-2">
      <article v-for="g in shown" :key="g.id" class="card flex flex-col border-t-4 border-t-gold">
        <span class="w-fit rounded bg-navy-soft px-2 py-1 text-xs font-semibold text-navy">{{ g.level }}</span>
        <h2 class="mt-2 text-xl font-bold">{{ g.title }}</h2>

        <div class="mt-4">
          <div class="flex justify-between text-xs text-slate-600"><span>{{ ready(g) }} of {{ g.items.length }} ready</span><span v-if="ready(g) === g.items.length" class="font-semibold text-green-700">All set</span></div>
          <div class="mt-1 h-2 overflow-hidden rounded-full bg-slate-200"><div class="h-full rounded-full bg-gold transition-all" :style="{ width: (ready(g) / g.items.length) * 100 + '%' }"></div></div>
        </div>

        <ul class="mt-4 space-y-1">
          <li v-for="(item, i) in g.items" :key="item">
            <label class="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 text-sm hover:bg-slate-50">
              <input v-model="checked[`${g.id}:${i}`]" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-navy" />
              <span :class="checked[`${g.id}:${i}`] ? 'text-slate-400 line-through' : ''">{{ item }}</span>
            </label>
          </li>
        </ul>

        <div class="mt-auto flex flex-wrap gap-2 pt-5">
          <button class="btn-line flex-1 !px-3 text-sm" disabled title="Placeholder. A real PDF will be added later."><Download class="h-4 w-4" />Demo PDF</button>
          <RouterLink :to="g.cta.to" class="btn-navy flex-1 !px-3 text-sm">{{ g.cta.label }}</RouterLink>
        </div>
      </article>
    </div>

    <p class="mt-8 text-sm text-slate-600">Not sure which one applies to you? <RouterLink to="/contact" class="font-semibold text-navy underline">Contact the school</RouterLink>.</p>
  </section>
</template>