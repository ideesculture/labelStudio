<script setup>
// Screen #/installation (CONTRAT.md § b.3 and i.2): schema state and migrations, PDF engine.
// In the demo (without the plugin), the data shown is simulated.
import { ref, computed } from 'vue'
import { api, apiMode, boot } from '../lib/api'
import { status, go } from '../router'
import { closeApp } from '../lib/host'
import { t, intlLocale } from '../lib/i18n'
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
    message.value = schema.value.state === 'ok' ? t('Tables installed and up to date.') : ''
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
    message.value = engine.value.state === 'ok' ? t('The PDF engine works.') : ''
  } catch (e) { error.value = e.message } finally { busy.value = '' }
}
const usable = computed(() => !needsInstall.value && engine.value.state === 'ok')
const STATE = { ok: t('in service'), missing: t('not found'), misconfigured: t('misconfigured'), unsupported: t('unsupported version'), failing: t('failing its test run') }
const SOURCE = { setting: t('wkhtmltopdfPath setting'), providence: t('Providence external_applications.conf'), path: t('server PATH') }
const fmtDate = (d) => (d ? new Date(d).toLocaleString(intlLocale) : '')
const wkHelp = t('labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.', { command: '<code>apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb</code>' })
</script>

<template>
  <div class="install">
    <header class="bar">
      <span class="brand"><Icon name="label" :size="18" />labelStudio</span>
      <span class="title">{{ t('Installation') }}</span>
      <span class="spacer"></span>
      <button v-if="usable" class="link" @click="go('print')"><Icon name="print" :size="14" />{{ t('Print labels') }}</button>
      <button class="link" @click="closeApp()"><Icon name="close" :size="14" />{{ t('Close') }}</button>
    </header>
    <main>
      <p v-if="!apiMode" class="note"><Icon name="flask" :size="15" /><span>{{ t('Demo: simulated state, no action is sent to the server.') }}</span></p>

      <section v-if="!canConfigure">
        <h1>labelStudio</h1>
        <p v-if="needsInstall">{{ t('labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.') }}</p>
        <p v-else-if="engine.state !== 'ok'">{{ t('Label printing is not available on this server. Contact the CollectiveAccess administrator.') }}</p>
      </section>

      <template v-else>
        <section>
          <h2>{{ t('labelStudio tables') }}</h2>
          <template v-if="needsInstall">
            <h1>{{ schema.state === 'outdated' ? t('Update labelStudio') : t('Install labelStudio') }}</h1>
            <ul class="list">
              <li v-for="m in schema.pending || []" :key="'m' + m.version">{{ t('Migration {n} · {name}', { n: String(m.version).padStart(3, '0'), name: m.name }) }}</li>
              <li v-for="mt in schema.missingTables || []" :key="'t' + mt">{{ t('Table to create: {name}', { name: mt }) }}</li>
            </ul>
            <button class="btn primary" :disabled="!!busy" @click="migrate">
              <Icon name="check" :size="15" />{{ busy === 'migrate' ? t('Installing…') : schema.state === 'outdated' ? t('Update') : t('Install') }}
            </button>
          </template>
          <template v-else>
            <p>{{ t('Schema version:') }} <strong>{{ schema.version }}</strong><span v-if="schema.state === 'newer'">{{ ' ' + t('(newer than plugin {version}: template editing disabled)', { version: B.pluginVersion }) }}</span>.</p>
            <table v-if="(schema.history || []).length" class="hist">
              <tr><th>{{ t('No.') }}</th><th>{{ t('Migration') }}</th><th>{{ t('Applied on') }}</th><th>{{ t('By') }}</th></tr>
              <tr v-for="h in schema.history" :key="h.version"><td>{{ String(h.version).padStart(3, '0') }}</td><td>{{ h.name }}</td><td>{{ fmtDate(h.appliedOn) }}</td><td>{{ h.appliedBy }}</td></tr>
            </table>
          </template>
        </section>

        <section>
          <h2>{{ t('PDF engine') }}</h2>
          <dl class="kv">
            <dt>{{ t('State') }}</dt><dd :class="engine.state === 'ok' ? 'ok' : 'ko'">{{ STATE[engine.state] || engine.state }}</dd>
            <dt>{{ t('Program') }}</dt><dd>{{ engine.path || '—' }}<span v-if="engine.source"> ({{ SOURCE[engine.source] }})</span></dd>
            <dt>{{ t('Version') }}</dt><dd>{{ engine.version || '—' }}<span v-if="engine.patchedQt === true">{{ ' ' + t('with patched Qt') }}</span><span v-else-if="engine.patchedQt === false">{{ ' ' + t('without patched Qt') }}</span></dd>
            <dt v-if="engine.reason">{{ t('Reason') }}</dt><dd v-if="engine.reason">{{ engine.reason }}</dd>
          </dl>
          <template v-if="engine.state !== 'ok'">
            <p class="msg" v-html="wkHelp"></p>
            <label class="field">{{ t('Path to wkhtmltopdf (wkhtmltopdfPath)') }}
              <input v-model="path" class="input" type="text" placeholder="/usr/local/bin/wkhtmltopdf" maxlength="500" />
            </label>
          </template>
          <button class="btn" :disabled="!!busy" @click="recheck"><Icon name="refresh" :size="15" />{{ busy === 'engine' ? t('Checking…') : t('Check again') }}</button>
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
