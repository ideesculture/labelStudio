// Reading and saving of the configuration screen: tables, fields of the table and type shown (only the latest
// answer is kept, confirmation before discarding unsaved changes), main settings. Without the plugin (demo),
// the catalogue is simulated and nothing is saved.
import { ref, computed, watch } from 'vue'
import { api, apiMode } from '../lib/api'
import { route } from '../router'
import { DEMO_CONFIG_TABLES, demoConfigFields } from '../data/demo'
import { toast } from '../toast'
import { t } from '../lib/i18n'

/**
 * fg: fields shown, in groups (useFieldGroups); initialTable: table asked by the address (#/configuration/<table>).
 */
export function useFieldConfig(fg, initialTable) {
  const tables = ref([])
  const table = ref(initialTable || 'ca_objects')
  const type = ref('')
  const types = computed(() => tables.value.find((tb) => tb.table === table.value)?.types || [])
  const loading = ref(false)
  // Unsaved changes to the settings (those of the fields: fg.dirty)
  const settingsDirty = ref(false)
  // The fields shown were read from the server (not while loading, nor after a failed reading): only then may
  // they be saved, since an empty list sent to FieldsSave brings the table back to the default catalogue
  const fieldsLoaded = ref(false)
  const fieldsError = ref(null)
  // Settings read from the server: otherwise the defaults shown must not be saved over the real ones
  const settingsLoaded = ref(!apiMode)
  const canSave = computed(() => !loading.value
    && ((fg.dirty.value && fieldsLoaded.value) || (settingsDirty.value && settingsLoaded.value)))
  const settings = ref({ singlePageEngine: 'server', openMode: 'iframe' })

  async function loadTables() {
    tables.value = apiMode ? (await api.get('Tables')).data : DEMO_CONFIG_TABLES
    if (!tables.value.some((tb) => tb.table === table.value)) table.value = tables.value[0]?.table || 'ca_objects'
  }
  // Sequence number of the latest reading of the fields: the answer to an older request is ignored
  let fieldsSeq = 0
  async function loadFields() {
    const n = ++fieldsSeq
    loading.value = true
    fieldsLoaded.value = false
    fieldsError.value = null
    fg.clear()
    try {
      const list = apiMode
        ? (await api.get('Fields', { table: table.value, type: type.value || null, mode: 'config' })).data.fields
        : demoConfigFields()
      if (n !== fieldsSeq) return
      fg.build(list)
      fg.dirty.value = false
      fieldsLoaded.value = true
    } catch (e) {
      if (n !== fieldsSeq) return
      fieldsError.value = e
      toast(e.message, 'error')
    } finally {
      if (n === fieldsSeq) loading.value = false
    }
  }
  async function loadSettings() {
    if (!apiMode) return
    settings.value = (await api.get('Settings')).data
    settingsLoaded.value = true
  }
  // Reading at the opening: tables and fields of the first table, then settings. A failure is shown with
  // “Retry”, which reads again only what is missing (fields being edited are not read over)
  let tablesLoaded = false
  const startError = ref(null)
  async function start() {
    startError.value = null
    try {
      if (!tablesLoaded) {
        await loadTables()
        tablesLoaded = true
        await loadFields()
      }
      if (!settingsLoaded.value) await loadSettings()
    } catch (e) {
      startError.value = e
      toast(e.message, 'error')
    }
  }

  // Changes of table or type made here (going back after a refusal, type reset with the table): no reading
  let quiet = false
  watch([table, type], ([tb], [oldTable, oldType]) => {
    if (quiet) {
      quiet = false
      return
    }
    if (fg.dirty.value) {
      if (!confirm(t('The changes to the fields have not been saved. Discard them?'))) {
        quiet = true
        table.value = oldTable
        type.value = oldType
        return
      }
      // discarded: no second question if the table or the type changes again while the fields load
      fg.dirty.value = false
    }
    // the types of the previous table do not apply to this one: a single reading, for all types
    if (tb !== oldTable && type.value) {
      quiet = true
      type.value = ''
    }
    loadFields()
    if (route.templateId !== table.value) history.replaceState(null, '', `${location.pathname}${location.search}#/configuration/${table.value}`)
  })

  async function save() {
    if (!canSave.value) return
    const n = fieldsSeq
    // only what was read and then changed is sent: settings alone are saved without FieldsSave
    const sendFields = fg.dirty.value && fieldsLoaded.value
    const sendSettings = settingsDirty.value && settingsLoaded.value
    try {
      if (apiMode && sendFields) {
        const body = { table: table.value, type: type.value || null, fields: fg.toSave() }
        const saved = (await api.post('FieldsSave', body)).data.fields
        // another table or type chosen while saving: the list shown is no longer this one
        if (n === fieldsSeq) fg.build(saved)
      }
      if (apiMode && sendSettings) {
        await api.post('SettingsSave', { singlePageEngine: settings.value.singlePageEngine, openMode: settings.value.openMode })
      }
      if (sendFields && n === fieldsSeq) fg.dirty.value = false
      if (sendSettings) settingsDirty.value = false
      toast(apiMode ? t('Configuration saved') : t('Demo: nothing is saved'))
    } catch (e) { toast(e.message, 'error') }
  }

  return {
    tables, table, type, types, settings, settingsDirty, loading, fieldsError, startError, canSave,
    start, loadFields, save,
  }
}
