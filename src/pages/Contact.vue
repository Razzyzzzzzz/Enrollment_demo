<script setup>
import { ref } from 'vue'
import { school } from '../data/school'
const f = ref({ name: '', email: '', message: '' }), err = ref({}), sent = ref(false)
function send() {
  err.value = {}
  if (!f.value.name.trim()) err.value.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(f.value.email)) err.value.email = 'Enter a valid email address.'
  if (f.value.message.trim().length < 10) err.value.message = 'Write at least 10 characters.'
  sent.value = !Object.keys(err.value).length
}
const map = 'https://www.google.com/maps?q=' + encodeURIComponent('Bajet-Castillo High School, Longos, Pulilan, Bulacan') + '&output=embed'
</script>
<template>
  <section class="section">
    <h1 class="text-4xl font-bold">Contact</h1>
    <div class="mt-8 grid gap-8 lg:grid-cols-2">
      <div>
        <p class="font-serif text-xl font-bold text-navy">{{ school.name }}</p>
        <p class="mt-2 text-slate-600">{{ school.address }}</p><p class="text-slate-600">{{ school.phone }}</p><p class="text-slate-600">{{ school.email }}</p>
        <p class="mt-2 text-slate-600">Facebook: {{ school.facebook }}</p>
        <iframe :src="map" title="School location map" class="mt-5 h-64 w-full rounded-xl border-0" loading="lazy"></iframe>
      </div>
      <form class="card space-y-4" novalidate @submit.prevent="send">
        <p class="demo-tag">Demo form — messages are not sent</p>
        <div v-for="[k, l] in [['name', 'Your name'], ['email', 'Email address']]" :key="k"><label :for="k" class="text-sm font-semibold">{{ l }} <span class="text-red-600">*</span></label><input :id="k" v-model="f[k]" class="input mt-1" /><p v-if="err[k]" class="mt-1 text-sm text-red-600">{{ err[k] }}</p></div>
        <div><label for="m" class="text-sm font-semibold">Message <span class="text-red-600">*</span></label><textarea id="m" v-model="f.message" rows="4" class="input mt-1"></textarea><p v-if="err.message" class="mt-1 text-sm text-red-600">{{ err.message }}</p></div>
        <button class="btn-navy">Send message</button>
        <p v-if="sent" class="rounded bg-green-50 p-3 text-sm text-green-800" role="status">Demo only: your message was not sent to the school.</p>
      </form>
    </div>
  </section>
</template>
