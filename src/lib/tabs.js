// WAI-ARIA tabs pattern with automatic activation; only the selected tab is in the Tab order

/** Keydown of the role="tablist" element. ids: in display order. The keys handled do not reach the editor shortcuts. */
export function onTabKeydown(e, ids, current, select) {
  const i = ids.indexOf(current)
  const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 }[e.key]
  if (to === undefined || !ids.length) return
  e.preventDefault()
  e.stopPropagation()
  const next = (to + ids.length) % ids.length
  select(ids[next])
  e.currentTarget.querySelectorAll('[role="tab"]')[next]?.focus()
}
