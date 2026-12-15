<script setup>
// Screen #/installation (CONTRAT.md § b.3 and i.2): schema state and migrations, PDF engine.
// In the demo (without the plugin), the data shown is simulated.
import { ref, computed } from 'vue'
import { api, apiMode, boot, applyStatus } from '../lib/api'
import { go } from '../router'
import { DEMO_STATUS } from '../data/demo'
import { closeApp } from '../lib/host'
import { t, intlLocale } from '../lib/i18n'
import Icon from './Icon.vue'
import TextSlots from './TextSlots.vue'

// Start-up state of the plugin (refreshed here by Status), or the simulated state of the demo
const startState = computed(() => (apiMode ? boot : DEMO_STATUS))
const schema = computed(() => startState.value.schema || {})
const engine = computed(() => startState.value.engine || {})
const canConfigure = computed(() => !!(startState.value.rights || {}).configure)
const needsInstall = computed(() => ['absent', 'error', 'outdated'].includes(schema.value.state))
const busy = ref('')
const message = ref('')
const error = ref('')

async function refresh() {
  if (!apiMode) return
  const { data } = await api.get('Status')
  applyStatus(data)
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
      // the path of wkhtmltopdf is read from the configuration files of the server only: nothing to send
      const { exposure: checked, ...data } = await api.post('EngineCheck', {}).then((r) => r.data)
      applyStatus(checked ? { engine: data, exposure: checked } : { engine: data })
      await refresh()
    }
    message.value = engine.value.state === 'ok' ? t('The PDF engine works.') : ''
  } catch (e) { error.value = e.message } finally { busy.value = '' }
}
const usable = computed(() => !needsInstall.value && engine.value.state === 'ok')
const STATE = { ok: t('in service'), missing: t('not found'), misconfigured: t('misconfigured'), unsupported: t('unsupported version'), failing: t('failing its test run') }
const SOURCE = { conf: t('conf/labelstudio.conf of the plugin'), providence: t('Providence external_applications.conf'), default: t('default path'), path: t('system directory') }
// Direct access to the files of the plugin and of its temporary directory, checked by the server (EngineCheck)
const exposure = computed(() => startState.value.exposure || null)
const EXPOSURE = { protected: t('protected'), exposed: t('exposed'), unverified: t('not verified'), reachable: t('answers') }
const TARGET = { positive: t('Providence page (control)'), plugin: t('Plugin files'), temp: t('Temporary files') }
// commands to run from outside: the check of the server does not see a proxy in front of it
const curlCommands = computed(() => Object.values((exposure.value && exposure.value.paths) || {})
  .filter((p) => typeof p === 'string' && p.startsWith('/'))
  .map((p) => "curl -s -o /dev/null -w '%{http_code}\\n' --max-redirs 0 " + location.origin + p))
const sandbox = computed(() => engine.value.sandbox || null)
const sandboxText = computed(() => {
  const s = sandbox.value
  if (!s) return ''
  const program = String(s.program || '')
  if (s.networkIsolated === true) return t('{program}: rendering works, network cut', { program })
  if (s.networkIsolated === false) return t('{program}: rendering works, but the network is NOT cut', { program })
  return t('{program}: rendering works, network isolation not verified', { program })
})
const fmtDate = (d) => (d ? new Date(d).toLocaleString(intlLocale) : '')
const wkHelp = t('labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed elsewhere than /usr/bin or /usr/local/bin, give its path in conf/labelstudio.conf of the plugin (wkhtmltopdf_path).')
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
            <p>{{ t('Schema version:') }} <strong>{{ schema.version }}</strong><span
              v-if="schema.state === 'newer'">{{ ' ' + t('(newer than plugin {version}: template editing disabled)', { version: startState.pluginVersion }) }}</span>.</p>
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
            <dt>{{ t('Version') }}</dt><dd>{{ engine.version || '—' }}<span v-if="engine.patchedQt === true">{{ ' ' + t('with patched Qt') }}</span><span
              v-else-if="engine.patchedQt === false">{{ ' ' + t('without patched Qt') }}</span></dd>
            <dt v-if="engine.reason">{{ t('Reason') }}</dt><dd v-if="engine.reason">{{ engine.reason }}</dd>
            <template v-if="sandbox"><dt>{{ t('Sandbox') }}</dt><dd :class="sandbox.networkIsolated === true ? 'ok' : 'ko'">{{ sandboxText }}</dd></template>
          </dl>
          <p v-if="engine.ignoredSetting" class="note warn ignored">
            <Icon name="warning" :size="15" /><span>{{ t('A path of wkhtmltopdf saved from this screen by an earlier version ({path}) is ignored and never run. To use it, write it in conf/labelstudio.conf of the plugin (wkhtmltopdf_path), then click “Check again”.', { path: engine.ignoredSetting }) }}</span>
          </p>
          <p v-if="engine.state !== 'ok'" class="msg"><TextSlots :text="wkHelp"><template #command><code>apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb</code></template></TextSlots></p>
          <template v-if="exposure">
            <h2>{{ t('Direct access to the files') }}</h2>
            <dl class="kv">
              <dt>{{ t('State') }}</dt><dd class="exposure" :class="exposure.state === 'protected' ? 'ok' : 'ko'">{{ EXPOSURE[exposure.state] || EXPOSURE.unverified }}</dd>
              <template v-for="item in exposure.items || []" :key="item.target"><dt>{{ TARGET[item.target] || item.target }}</dt>
                <dd>{{ EXPOSURE[item.state] || EXPOSURE.unverified }}<span v-if="item.status"> (HTTP {{ item.status }})</span></dd></template>
            </dl>
            <p v-if="exposure.reason" class="msg">{{ exposure.reason }}</p>
            <p v-if="exposure.state === 'exposed'" class="msg">{{ t('The web server serves these files without going through Providence. Under Apache, let the .htaccess files apply (AllowOverride); under nginx, add the refusal blocks given in LISEZMOI.md. Then click “Check again”.') }}</p>
            <p class="msg">{{ t('This check asks the web server directly, on its own address: a proxy or load balancer in front of it is not seen. From a machine outside, run (403 or 404 expected for each address):') }}</p>
            <pre v-if="curlCommands.length" class="curl">{{ curlCommands.join('\n') }}</pre>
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
