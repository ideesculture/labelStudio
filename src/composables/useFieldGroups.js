// Renamable groups, in display order: [{ id, name, fields }]. On the server, a group exists only through the group
// property of its fields: an empty group is not saved
import { ref, computed } from 'vue'
import { t } from '../lib/i18n'
import { firstFreeName } from '../lib/text'

export function useFieldGroups() {
  const groups = ref([])
  const dirty = ref(false)
  let groupSeq = 0
  const fields = computed(() => groups.value.flatMap((g) => g.fields))
  const enabledCount = computed(() => fields.value.filter((f) => f.enabled).length)

  /** The empty groups already shown are kept. */
  function build(list) {
    const empty = groups.value.filter((g) => !g.fields.length)
    const by = new Map()
    for (const f of [...list].sort((a, b) => a.rank - b.rank)) {
      const name = f.group || t('Record')
      if (!by.has(name)) by.set(name, [])
      by.get(name).push(f)
    }
    groups.value = [...by.entries()].map(([name, fs]) => ({ id: ++groupSeq, name, fields: fs }))
    for (const g of empty) if (!by.has(g.name)) groups.value.push(g)
  }

  function clear() {
    groups.value = []
  }

  function touch() {
    dirty.value = true
  }

  function setAll(list, on) {
    for (const f of list) f.enabled = on
    dirty.value = true
  }

  /** The group gets a free name. */
  function addGroup() {
    const names = new Set(groups.value.map((x) => x.name))
    const g = { id: ++groupSeq, name: firstFreeName(t('New group'), names, (b, n) => `${b} ${n}`), fields: [] }
    groups.value.push(g)
    return g
  }

  /** An empty name is refused; the name of another group merges the two. */
  function renameGroup(g, value) {
    const name = String(value).trim().slice(0, 100)
    if (!name || name === g.name) return
    const other = groups.value.find((x) => x !== g && x.name === name)
    if (other) {
      other.fields.push(...g.fields)
      groups.value.splice(groups.value.indexOf(g), 1)
      for (const f of other.fields) f.group = name
    } else {
      g.name = name
      for (const f of g.fields) f.group = name
    }
    dirty.value = true
  }

  function moveGroup(g, d) {
    const i = groups.value.indexOf(g)
    const j = i + d
    if (j < 0 || j >= groups.value.length) return
    groups.value.splice(i, 1)
    groups.value.splice(j, 0, g)
    dirty.value = true
  }

  function removeGroup(g) {
    if (!g.fields.length) groups.value.splice(groups.value.indexOf(g), 1)
  }

  /** Before or after the row of field target, or at the end of group g. */
  function place(f, g, target = null, pos = 'after') {
    if (target === f) return
    const from = groups.value.find((x) => x.fields.includes(f))
    if (from) from.fields.splice(from.fields.indexOf(f), 1)
    const i = target ? g.fields.indexOf(target) + (pos === 'after' ? 1 : 0) : g.fields.length
    g.fields.splice(i, 0, f)
    f.group = g.name
    dirty.value = true
  }

  /** At the end of a group, the field goes to the neighbouring one. Returns false when it cannot move. */
  function step(f, d) {
    const gi = groups.value.findIndex((x) => x.fields.includes(f))
    const g = groups.value[gi]
    const i = g.fields.indexOf(f)
    const j = i + d
    if (j >= 0 && j < g.fields.length) {
      g.fields.splice(i, 1)
      g.fields.splice(j, 0, f)
    } else {
      const to = groups.value[gi + d]
      if (!to) return false
      g.fields.splice(i, 1)
      if (d < 0) to.fields.push(f); else to.fields.unshift(f)
      f.group = to.name
    }
    dirty.value = true
    return true
  }

  /** As sent to FieldsSave: rank in display order, group of the row, definition of an added field. */
  function toSave() {
    return groups.value.flatMap((g) => g.fields.map((f) => ({ f, group: g.name }))).map(({ f, group }, k) => ({
      key: f.key, enabled: f.enabled, rank: k, label: f.label, group,
      definition: f.source === 'custom' ? (f.kind === 'bundle' ? { kind: 'bundle', bundle: f.bundle } : { kind: 'template', template: f.template, options: f.options }) : null,
    }))
  }

  return {
    groups, dirty, fields, enabledCount,
    build, clear, touch, setAll, addGroup, renameGroup, moveGroup, removeGroup, place, step, toSave,
  }
}
