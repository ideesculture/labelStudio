<script setup>
// Écran #/configuration[/<table>] (droit configure, CONTRAT.md § b.3 et e.6) : champs proposés dans l'éditeur,
// par table et par type (cases à cocher, libellé, rang), et réglages principaux.
// Sans plugin (démonstration) et tant que le lot L2 n'a pas livré le catalogue, les données sont simulées.
import { ref, computed, watch, onMounted } from 'vue'
import { api, apiMode } from '../lib/api'
import { route, go } from '../router'
import { closeApp } from '../lib/host'
import { GROUPS } from '../data/catalog'
import { toast } from '../store'
import Icon from './Icon.vue'

const DEMO_TABLES = [
  { table: 'ca_objects', name: 'Objets', types: [{ code: 'contenant', name: 'Contenant' }, { code: 'mobilier', name: 'Mobilier' }, { code: 'prelevement', name: 'Prélèvement' }] },
  { table: 'ca_collections', name: 'Collections', types: [{ code: 'operations', name: 'Opération' }] },
  { table: 'ca_storage_locations', name: 'Emplacements', types: [{ code: 'palette', name: 'Palette' }, { code: 'tablette', name: 'Tablette' }] },
  { table: 'ca_entities', name: 'Entités', types: [{ code: 'ind', name: 'Personne' }, { code: 'org', name: 'Organisme' }] },
]
function demoFields() {
  let rank = 0
  return GROUPS.flatMap((g) => g.fields.filter((f) => !f.kind).map((f) => ({
    key: 't_' + f.key, label: f.label, group: g.label, kind: 'template', template: 'demo:' + f.key,
    enabled: !/poids|volume|classe/.test(f.key), rank: rank++, source: 'default', typeCode: null,
  })))
}

const tables = ref([])
const table = ref(route.templateId || 'ca_objects')
const type = ref('')
const fields = ref([])
const loading = ref(false)
const dirty = ref(false)
const q = ref('')
const settings = ref({ singlePageEngine: 'server', openMode: 'iframe' })

async function loadTables() {
  tables.value = apiMode ? (await api.get('Tables')).data : DEMO_TABLES
  if (!tables.value.some((t) => t.table === table.value)) table.value = tables.value[0]?.table || 'ca_objects'
}
async function loadFields() {
  loading.value = true
  try {
    fields.value = apiMode
      ? (await api.get('Fields', { table: table.value, type: type.value || null, mode: 'config' })).data.fields
      : demoFields()
    fields.value.sort((a, b) => a.rank - b.rank)
    dirty.value = false
  } catch (e) { toast(e.message, 'error') } finally { loading.value = false }
}
async function loadSettings() {
  if (apiMode) settings.value = (await api.get('Settings')).data
}
onMounted(async () => {
  try { await loadTables(); await loadFields(); await loadSettings() } catch (e) { toast(e.message, 'error') }
})
watch([table, type], () => { loadFields(); if (route.templateId !== table.value) history.replaceState(null, '', `${location.pathname}${location.search}#/configuration/${table.value}`) })
watch(table, () => { type.value = '' })

const types = computed(() => tables.value.find((t) => t.table === table.value)?.types || [])
const groups = computed(() => {
  const n = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const out = new Map()
  for (const f of fields.value) {
    if (q.value && !n(f.label + ' ' + f.key).includes(n(q.value))) continue
    if (!out.has(f.group)) out.set(f.group, [])
    out.get(f.group).push(f)
  }
  return [...out.entries()]
})
const enabledCount = computed(() => fields.value.filter((f) => f.enabled).length)
function setAll(list, on) { for (const f of list) f.enabled = on; dirty.value = true }
function move(f, d) {
  const i = fields.value.indexOf(f)
  const j = i + d
  if (j < 0 || j >= fields.value.length) return
  fields.value.splice(i, 1); fields.value.splice(j, 0, f)
  fields.value.forEach((x, k) => { x.rank = k })
  dirty.value = true
}
async function save() {
  try {
    if (apiMode) {
      const body = { table: table.value, type: type.value || null, fields: fields.value.map((f, k) => ({
        key: f.key, enabled: f.enabled, rank: k, label: f.label, group: f.group,
        definition: f.source === 'custom' ? (f.kind === 'bundle' ? { kind: 'bundle', bundle: f.bundle } : { kind: 'template', template: f.template, options: f.options }) : null,
      })) }
      fields.value = (await api.post('FieldsSave', body)).data.fields
      await api.post('SettingsSave', { singlePageEngine: settings.value.singlePageEngine, openMode: settings.value.openMode })
    }
    dirty.value = false
    toast(apiMode ? 'Configuration enregistrée' : 'Démonstration : rien n\'est enregistré')
  } catch (e) { toast(e.message, 'error') }
}
</script>

<template>
  <div class="config">
    <header class="bar">
      <span class="brand"><Icon name="label" :size="18" />labelStudio</span>
      <span class="title">Configuration</span>
      <span class="spacer"></span>
      <button class="link" @click="go('install')"><Icon name="shield" :size="14" />Installation</button>
      <button class="link" @click="go('print')"><Icon name="print" :size="14" />Imprimer des étiquettes</button>
      <button class="link" @click="closeApp()"><Icon name="close" :size="14" />Fermer</button>
    </header>
    <main>
      <p v-if="!apiMode" class="note"><Icon name="flask" :size="15" /><span>Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).</span></p>
      <section>
        <h1>Champs proposés dans l'éditeur</h1>
        <div class="filters">
          <label>Table
            <select v-model="table" class="select"><option v-for="t in tables" :key="t.table" :value="t.table">{{ t.name }}</option></select>
          </label>
          <label>Type
            <select v-model="type" class="select"><option value="">Tous les types</option><option v-for="t in types" :key="t.code" :value="t.code">{{ t.name }}</option></select>
          </label>
          <input v-model="q" class="input search" type="search" placeholder="Rechercher un champ" />
          <span class="count">{{ enabledCount }} / {{ fields.length }} champs proposés</span>
        </div>
        <p class="hint">Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.</p>
        <div v-if="loading" class="hint">Chargement…</div>
        <div v-for="[g, list] in groups" :key="g" class="group">
          <div class="ghead">
            <strong>{{ g }}</strong>
            <button class="link small" @click="setAll(list, true)">Tout cocher</button>
            <button class="link small" @click="setAll(list, false)">Tout décocher</button>
          </div>
          <div v-for="f in list" :key="f.key" class="row" :class="{ off: !f.enabled }">
            <input v-model="f.enabled" type="checkbox" :title="f.enabled ? 'Proposé dans l\'éditeur' : 'Masqué dans l\'éditeur'" @change="dirty = true" />
            <input v-model="f.label" class="input lbl" type="text" maxlength="255" @input="dirty = true" />
            <code class="key" :title="f.kind === 'template' ? f.template : f.bundle">{{ f.key }}</code>
            <span class="src">{{ f.source === 'custom' ? 'ajouté' : 'catalogue' }}</span>
            <button class="icon-btn sm" title="Monter" @click="move(f, -1)"><Icon name="chevronUp" :size="13" /></button>
            <button class="icon-btn sm" title="Descendre" @click="move(f, 1)"><Icon name="chevronDown" :size="13" /></button>
          </div>
        </div>
      </section>
      <section>
        <h2>Réglages</h2>
        <label class="opt"><input v-model="settings.singlePageEngine" type="radio" value="server" @change="dirty = true" /> Toute impression produit un PDF sur le serveur (recommandé)</label>
        <label class="opt"><input v-model="settings.singlePageEngine" type="radio" value="browser" @change="dirty = true" /> Une planche seule s'imprime par le navigateur</label>
        <label class="opt"><input v-model="settings.openMode" type="radio" value="iframe" @change="dirty = true" /> Ouvrir labelStudio par-dessus la page de CollectiveAccess</label>
        <label class="opt"><input v-model="settings.openMode" type="radio" value="tab" @change="dirty = true" /> Ouvrir labelStudio dans un nouvel onglet</label>
      </section>
      <div class="actions"><button class="btn primary" :disabled="!dirty" @click="save"><Icon name="save" :size="15" />Enregistrer</button></div>
    </main>
  </div>
</template>

<style scoped>
.config { height: 100vh; overflow-y: auto; background: var(--bg); font-size: 13px; }
.bar { display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 16px; background: var(--accent); color: #fff; }
.brand { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; }
.title { opacity: .85; }
.spacer { flex: 1; }
.bar .link { color: #e6edff; background: transparent; border: 0; display: inline-flex; gap: 6px; align-items: center; }
main { max-width: 980px; margin: 0 auto; padding: 28px 24px 60px; }
section { background: #fff; border: 1px solid var(--border, #e3e6ea); border-radius: 10px; padding: 18px 22px; margin-bottom: 18px; }
h1 { font-size: 18px; margin: 0 0 12px; }
h2 { font-size: 15px; margin: 0 0 10px; }
.filters { display: flex; gap: 14px; align-items: flex-end; flex-wrap: wrap; }
.filters label { display: flex; flex-direction: column; gap: 4px; color: var(--text-2); }
.search { width: 220px; }
.count { margin-left: auto; color: var(--text-2); }
.hint { color: var(--text-2); }
.group { margin-top: 14px; }
.ghead { display: flex; gap: 12px; align-items: center; padding: 4px 0; border-bottom: 1px solid #eef0f3; }
.row { display: flex; gap: 10px; align-items: center; padding: 3px 0; }
.row.off .lbl { color: var(--text-2); }
.lbl { flex: 1; max-width: 360px; }
.key { color: var(--text-2); font-size: 11px; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.src { color: var(--text-2); font-size: 11px; width: 70px; }
.opt { display: flex; gap: 8px; align-items: center; padding: 3px 0; }
.actions { display: flex; justify-content: flex-end; }
.note { display: flex; gap: 8px; align-items: center; }
</style>
