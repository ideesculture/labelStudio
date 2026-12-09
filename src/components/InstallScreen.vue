<script setup>
// Écran #/installation (CONTRAT.md § b.3 et i.2) : état du schéma et migrations, moteur PDF.
// En démonstration (sans plugin), les données affichées sont simulées.
import { ref, computed } from 'vue'
import { api, apiMode, boot } from '../lib/api'
import { status, go } from '../router'
import { closeApp } from '../lib/host'
import Icon from './Icon.vue'

const DEMO = {
  schema: { state: 'ok', version: 1, latest: 1, pending: [], missingTables: [], history: [{ version: 1, name: 'initial', appliedOn: '2026-12-09T10:00:00+01:00', appliedBy: 'administrator' }] },
  engine: { state: 'ok', name: 'wkhtmltopdf', version: '0.12.6.1', patchedQt: true, path: '/usr/local/bin/wkhtmltopdf', source: 'path', reason: null, renderVersion: '1.0.0' },
  rights: { configure: true },
  pluginVersion: '1.0.0',
}
const B = ref(apiMode ? boot : DEMO)
const schema = computed(() => B.value.schema || {})
const engine = computed(() => B.value.engine || {})
const canConfigure = computed(() => !!(B.value.rights || {}).configure)
const needsInstall = computed(() => ['absent', 'error', 'outdated'].includes(schema.value.state))
const busy = ref('')
const message = ref('')
const error = ref('')
const path = ref('')

async function refresh() {
  if (!apiMode) return
  const { data } = await api.get('Status')
  B.value = { ...boot, ...data }
  Object.assign(boot, data)
  status.schema = data.schema.state
  status.engine = data.engine.state
}
async function migrate() {
  busy.value = 'migrate'; error.value = ''; message.value = ''
  try {
    if (apiMode) await api.post('Migrate', { target: schema.value.latest })
    await refresh()
    message.value = schema.value.state === 'ok' ? 'Tables installées et à jour.' : ''
  } catch (e) { error.value = e.message } finally { busy.value = '' }
}
async function recheck() {
  busy.value = 'engine'; error.value = ''; message.value = ''
  try {
    if (apiMode) {
      if (path.value.trim()) await api.post('SettingsSave', { wkhtmltopdfPath: path.value.trim() })
      const { data } = await api.post('EngineCheck', {})
      B.value = { ...B.value, engine: data }
      status.engine = data.state
      await refresh()
    }
    message.value = engine.value.state === 'ok' ? 'Le moteur PDF fonctionne.' : ''
  } catch (e) { error.value = e.message } finally { busy.value = '' }
}
const usable = computed(() => !needsInstall.value && engine.value.state === 'ok')
const STATE = { ok: 'en service', missing: 'introuvable', misconfigured: 'mal configuré', unsupported: 'version non prise en charge', failing: "en échec à l'essai" }
const SOURCE = { setting: 'réglage wkhtmltopdfPath', providence: 'external_applications.conf de Providence', path: 'PATH du serveur' }
const fmtDate = (d) => (d ? new Date(d).toLocaleString('fr-FR') : '')
</script>

<template>
  <div class="install">
    <header class="bar">
      <span class="brand"><Icon name="label" :size="18" />labelStudio</span>
      <span class="title">Installation</span>
      <span class="spacer"></span>
      <button v-if="usable" class="link" @click="go('print')"><Icon name="print" :size="14" />Imprimer des étiquettes</button>
      <button class="link" @click="closeApp()"><Icon name="close" :size="14" />Fermer</button>
    </header>
    <main>
      <p v-if="!apiMode" class="note"><Icon name="flask" :size="15" /><span>Démonstration : état simulé, aucune action n'est envoyée au serveur.</span></p>

      <section v-if="!canConfigure">
        <h1>labelStudio</h1>
        <p v-if="needsInstall">labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.</p>
        <p v-else-if="engine.state !== 'ok'">L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.</p>
      </section>

      <template v-else>
        <section>
          <h2>Tables de labelStudio</h2>
          <template v-if="needsInstall">
            <h1>{{ schema.state === 'outdated' ? 'Mettre à jour labelStudio' : 'Installer labelStudio' }}</h1>
            <ul class="list">
              <li v-for="m in schema.pending || []" :key="'m' + m.version">Migration {{ String(m.version).padStart(3, '0') }} · {{ m.name }}</li>
              <li v-for="t in schema.missingTables || []" :key="'t' + t">Table à créer : {{ t }}</li>
            </ul>
            <button class="btn primary" :disabled="!!busy" @click="migrate">
              <Icon name="check" :size="15" />{{ busy === 'migrate' ? 'Installation en cours…' : schema.state === 'outdated' ? 'Mettre à jour' : 'Installer' }}
            </button>
          </template>
          <template v-else>
            <p>Version du schéma : <strong>{{ schema.version }}</strong><span v-if="schema.state === 'newer'"> (plus récente que le plugin {{ B.pluginVersion }} : modification des modèles désactivée)</span>.</p>
            <table v-if="(schema.history || []).length" class="hist">
              <tr><th>N°</th><th>Migration</th><th>Appliquée le</th><th>Par</th></tr>
              <tr v-for="h in schema.history" :key="h.version"><td>{{ String(h.version).padStart(3, '0') }}</td><td>{{ h.name }}</td><td>{{ fmtDate(h.appliedOn) }}</td><td>{{ h.appliedBy }}</td></tr>
            </table>
          </template>
        </section>

        <section>
          <h2>Moteur PDF</h2>
          <dl class="kv">
            <dt>État</dt><dd :class="engine.state === 'ok' ? 'ok' : 'ko'">{{ STATE[engine.state] || engine.state }}</dd>
            <dt>Programme</dt><dd>{{ engine.path || '—' }}<span v-if="engine.source"> ({{ SOURCE[engine.source] }})</span></dd>
            <dt>Version</dt><dd>{{ engine.version || '—' }}<span v-if="engine.patchedQt === true"> avec Qt patché</span><span v-else-if="engine.patchedQt === false"> sans Qt patché</span></dd>
            <dt v-if="engine.reason">Raison</dt><dd v-if="engine.reason">{{ engine.reason }}</dd>
          </dl>
          <template v-if="engine.state !== 'ok'">
            <p class="msg">labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple <code>apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb</code>), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.</p>
            <label class="field">Chemin de wkhtmltopdf (wkhtmltopdfPath)
              <input v-model="path" class="input" type="text" placeholder="/usr/local/bin/wkhtmltopdf" maxlength="500" />
            </label>
          </template>
          <button class="btn" :disabled="!!busy" @click="recheck"><Icon name="refresh" :size="15" />{{ busy === 'engine' ? 'Vérification…' : 'Vérifier de nouveau' }}</button>
        </section>
        <p v-if="message" class="note ok"><Icon name="check" :size="15" /><span>{{ message }}</span></p>
        <p v-if="error" class="note warn"><Icon name="warning" :size="15" /><span>{{ error }}</span></p>
      </template>
    </main>
  </div>
</template>

<style scoped>
.install { height: 100vh; overflow-y: auto; background: var(--bg); font-size: 13px; }
.bar { display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 16px; background: var(--accent); color: #fff; }
.brand { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; }
.title { opacity: .85; }
.spacer { flex: 1; }
.bar .link { color: #e6edff; background: transparent; border: 0; display: inline-flex; gap: 6px; align-items: center; }
main { max-width: 860px; margin: 0 auto; padding: 28px 24px 60px; }
section { background: #fff; border: 1px solid var(--border, #e3e6ea); border-radius: 10px; padding: 18px 22px; margin-bottom: 18px; }
h1 { font-size: 20px; margin: 0 0 10px; }
h2 { font-size: 15px; margin: 0 0 12px; }
.list { margin: 0 0 14px; padding-left: 18px; }
.hist { border-collapse: collapse; width: 100%; }
.hist th, .hist td { text-align: left; padding: 4px 8px; border-bottom: 1px solid #eef0f3; }
.kv { display: grid; grid-template-columns: 110px 1fr; gap: 6px 12px; margin: 0 0 14px; }
.kv dt { color: var(--text-2); }
.kv dd { margin: 0; }
.kv .ok { color: #1a7f37; font-weight: 600; }
.kv .ko { color: var(--danger, #b42318); font-weight: 600; }
.msg { line-height: 1.5; }
.field { display: flex; flex-direction: column; gap: 4px; margin: 10px 0 14px; color: var(--text-2); }
.note { display: flex; gap: 8px; align-items: center; }
</style>
