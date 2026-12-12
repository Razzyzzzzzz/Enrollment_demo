<script setup>
import { reactive, ref } from 'vue'
import { ShieldCheck, Trash2 } from 'lucide-vue-next'
import EnrollmentSteps from '../components/EnrollmentSteps.vue'
import { programs } from '../data/programs'
import { school } from '../data/school'

const labels = ['Student', 'Academic', 'Guardian', 'Review']
const fields = [
  [['firstName', "Learner's first name"], ['middleName', 'Middle name', true], ['lastName', 'Last name'], ['dob', 'Date of birth', false, 'date'], ['gender', 'Gender', false, 'select', ['Female', 'Male', 'Prefer not to say']], ['contact', 'Contact number'], ['email', 'Email address'], ['address', 'Complete address']],
  [['prevSchool', 'Previous school'], ['grade', 'Grade level', false, 'select', ['Grade 11', 'Grade 12']], ['strand', 'Preferred strand', false, 'select', programs.map((p) => p.code)], ['sy', 'School year', false, 'select', [school.schoolYear]]],
  [['guardian', 'Parent or guardian name'], ['guardianContact', 'Parent or guardian contact number']]
]
const form = reactive({ sy: school.schoolYear })
const consent = reactive({ privacy: false, guardian: false })
const errors = ref({}), consentError = ref(''), step = ref(0), done = ref(false), loading = ref(false), ref_no = ref('')
const rules = { contact: /^(09|\+639)\d{9}$/, guardianContact: /^(09|\+639)\d{9}$/, email: /^\S+@\S+\.\S+$/ }

function validate() {
  const e = {}
  for (const [k, l, optional] of fields[step.value] || []) {
    const v = (form[k] || '').toString().trim()
    if (!v && !optional) e[k] = `${l} is required.`
    else if (v && rules[k] && !rules[k].test(v)) e[k] = k === 'email' ? 'Enter a valid email address.' : 'Use the format 09XXXXXXXXX.'
  }
  errors.value = e
  return !Object.keys(e).length
}
const next = () => { if (validate()) step.value++ }
const back = () => { errors.value = {}; consentError.value = ''; step.value-- }
function submit() {
  if (!consent.privacy || !consent.guardian) { consentError.value = 'Check both boxes to submit the demo.'; return }
  consentError.value = ''
  loading.value = true
  setTimeout(() => { ref_no.value = 'DEMO-' + Date.now().toString().slice(-8); loading.value = false; done.value = true }, 900)
}
const print = () => window.print()
function reset() {
  Object.keys(form).forEach((k) => delete form[k])
  form.sy = school.schoolYear
  consent.privacy = consent.guardian = false
  errors.value = {}; consentError.value = ''; step.value = 0; done.value = false
}
</script>

<template>
  <section class="section max-w-3xl">
    <h1 class="text-4xl font-bold">Enrollment</h1>
    <p class="mt-3 rounded-lg border-l-4 border-gold bg-gold/20 p-3 text-sm font-semibold text-navy-dark">DEMO ENROLLMENT SYSTEM — This is a prototype. Submissions are not officially recorded.</p>

    <!-- Data privacy summary -->
    <aside class="mt-4 rounded-xl border border-navy/20 bg-navy-soft p-5" aria-labelledby="priv-h">
      <div class="flex items-start gap-3">
        <ShieldCheck class="mt-0.5 h-6 w-6 shrink-0 text-navy" />
        <div class="text-sm">
          <h2 id="priv-h" class="font-sans text-base font-bold">Your privacy comes first</h2>
          <ul class="mt-2 list-disc space-y-1 pl-4 text-slate-700">
            <li><strong>Use sample data only.</strong> Please do not enter a real learner's information in this demo.</li>
            <li><strong>Nothing is saved or sent.</strong> This prototype has no server or database. What you type stays in this browser tab and is erased when you refresh, close the page, or clear your entries.</li>
            <li>Only fields marked <span class="text-red-600">*</span> are required. Skip the optional ones.</li>
          </ul>
          <details class="mt-3">
            <summary class="cursor-pointer font-semibold text-navy hover:underline">Read the full Data Privacy Notice (draft)</summary>
            <div class="mt-3 space-y-3 rounded-lg bg-white p-4 text-slate-700">
              <p class="demo-tag">Draft for the future system. The school must review and approve the official wording.</p>
              <p><strong>Law.</strong> Personal information is handled under the Data Privacy Act of 2012 (Republic Act No. 10173).</p>
              <p><strong>What we would collect.</strong> Learner's name, date of birth, gender, contact details, address, previous school, grade level, preferred strand, and the parent or guardian's name and contact number.</p>
              <p><strong>Why.</strong> To process a Senior High School enrollment and contact the learner's family about it. It would not be used for any other purpose without consent.</p>
              <p><strong>Who can see it.</strong> Only authorized school personnel involved in enrollment. Not sold or shared for marketing.</p>
              <p><strong>How long.</strong> In this demo, nothing is stored. For the real system, the school will state its retention period.</p>
              <p><strong>Your rights.</strong> To be informed, to access and correct your data, to object, to request erasure or blocking, and to file a complaint with the National Privacy Commission.</p>
              <p><strong>Contact.</strong> School Data Protection Officer: [name and email to be provided by the school]</p>
            </div>
          </details>
        </div>
      </div>
    </aside>

    <div class="mt-8"><EnrollmentSteps :steps="labels" :current="step" /></div>

    <form class="card mt-6" novalidate @submit.prevent="step < 3 ? next() : submit()">
      <div v-if="step < 3" class="grid gap-4 sm:grid-cols-2">
        <div v-for="[k, l, optional, type, opts] in fields[step]" :key="k" :class="k === 'address' ? 'sm:col-span-2' : ''">
          <label :for="k" class="text-sm font-semibold">{{ l }} <span v-if="!optional" class="text-red-600" aria-hidden="true">*</span><span v-else class="font-normal text-slate-500">(optional)</span></label>
          <select v-if="type === 'select'" :id="k" v-model="form[k]" class="input mt-1" :aria-invalid="!!errors[k]"><option value="" disabled>Select</option><option v-for="o in opts" :key="o">{{ o }}</option></select>
          <input v-else :id="k" v-model="form[k]" :type="type || 'text'" class="input mt-1" :aria-invalid="!!errors[k]" autocomplete="off" />
          <p v-if="errors[k]" class="mt-1 text-sm text-red-600" role="alert">{{ errors[k] }}</p>
        </div>
      </div>

      <div v-else>
        <h2 class="text-xl font-bold">Review your details</h2>
        <dl class="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          <template v-for="g in fields" :key="g[0][0]"><div v-for="[k, l] in g" :key="k"><dt class="text-slate-500">{{ l }}</dt><dd class="font-semibold">{{ form[k] || '—' }}</dd></div></template>
        </dl>
        <fieldset class="mt-6 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
          <legend class="px-1 font-semibold text-navy">Consent</legend>
          <label class="flex items-start gap-3"><input v-model="consent.privacy" type="checkbox" class="mt-1 h-4 w-4 accent-navy" /><span>I have read the Data Privacy Notice and understand that this is a demo. Nothing I entered is saved or sent.</span></label>
          <label class="flex items-start gap-3"><input v-model="consent.guardian" type="checkbox" class="mt-1 h-4 w-4 accent-navy" /><span>I am the learner's parent or guardian, or I have their parent or guardian's permission to enter these details.</span></label>
          <p v-if="consentError" class="text-red-600" role="alert">{{ consentError }}</p>
        </fieldset>
      </div>

      <div class="mt-6 flex items-center justify-between gap-3">
        <button v-if="step" type="button" class="btn-line" @click="back">Back</button><span v-else></span>
        <button class="btn-navy" :disabled="loading">{{ loading ? 'Submitting…' : step < 3 ? 'Continue' : 'Submit demo enrollment' }}</button>
      </div>
    </form>

    <div class="mt-3 text-right"><button type="button" class="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-red-700" @click="reset"><Trash2 class="h-4 w-4" />Clear all entries</button></div>

    <!-- Success modal -->
    <div v-if="done" class="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-labelledby="ok">
      <div class="print-area w-full max-w-md rounded-xl bg-white p-6">
        <h2 id="ok" class="text-2xl font-bold">Demo enrollment complete</h2>
        <p class="mt-2 text-sm text-slate-600">Reference number (demo only):</p>
        <p class="font-mono text-2xl font-bold text-navy">{{ ref_no }}</p>
        <p class="mt-2 text-sm">{{ form.firstName }} {{ form.lastName }} · {{ form.grade }} · {{ form.strand }} · S.Y. {{ form.sy }}</p>
        <p class="mt-3 rounded bg-gold/20 p-2 text-xs font-semibold">This was a prototype. Nothing was recorded or sent to the school.</p>
        <p class="no-print mt-2 text-xs text-slate-500">Closing this window erases everything you entered.</p>
        <div class="no-print mt-5 flex gap-2"><button class="btn-navy" @click="print">Print summary</button><button class="btn-line" @click="reset">Close and clear data</button></div>
      </div>
    </div>
  </section>
</template>