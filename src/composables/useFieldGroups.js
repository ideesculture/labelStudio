// Fields of the configuration screen arranged in renamable groups, in display order: [{ id, name, fields }].
// The order of the fields is that of the groups, then of the rows. A group exists on the server side only
// through its fields (group property of each field, rank): an empty group is not saved.
import { ref, computed } from 'vue'
import { t } from '../lib/i18n'
import { firstFreeName } from '../lib/text'

export function useFieldGroups() {
  const groups = ref([])
  // Unsaved changes to the fields shown
  const dirty = ref(false)
  let groupSeq = 0
  const fields = computed(() => groups.value.flatMap((g) => g.fields))
  const enabledCount = computed(() => fields.value.filter((f) => f.enabled).length)

  /** Groups of a list of fields (rank order, group property); the empty groups already shown are kept. */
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

  /** Changes made directly to a field (checkbox, label). */
  function touch() {
    dirty.value = true
  }

  function setAll(list, on) {
    for (const f of list) f.enabled = on
    dirty.value = true
  }

  /** Adds an empty group with a free name; returns it. */
  function addGroup() {
    const names = new Set(groups.value.map((x) => x.name))
    const g = { id: ++groupSeq, name: firstFreeName(t('New group'), names, (b, n) => `${b} ${n}`), fields: [] }
    groups.value.push(g)
    return g
  }

  /** Renames a group: an empty name is refused; the name of another group merges the two. */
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

  /** Moves a group up (d = -1) or down (d = 1). */
  function moveGroup(g, d) {
    const i = groups.value.indexOf(g)
    const j = i + d
    if (j < 0 || j >= groups.value.length) return
    groups.value.splice(i, 1)
    groups.value.splice(j, 0, g)
    dirty.value = true
  }

  /** Removes a group, if it is empty. */
  function removeGroup(g) {
    if (!g.fields.length) groups.value.splice(groups.value.indexOf(g), 1)
  }

  /** Puts field f in group g, before or after the row of field target, or at the end of the group. */
  function place(f, g, target = null, pos = 'after') {
    if (target === f) return
    const from = groups.value.find((x) => x.fields.includes(f))
    if (from) from.fields.splice(from.fields.indexOf(f), 1)
    const i = target ? g.fields.indexOf(target) + (pos === 'after' ? 1 : 0) : g.fields.length
    g.fields.splice(i, 0, f)
    f.group = g.name
    dirty.value = true
  }

  /**
   * Moves a field one row up (d = -1) or down (d = 1); at the end of a group, it goes to the neighbouring
   * group. Returns false when it cannot move (first row of the first group, last row of the last one).
   */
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

  /** Fields as sent to FieldsSave: rank in display order, group of their row, definition of an added field. */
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
