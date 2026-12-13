// Keyboard of a row of tabs (WAI-ARIA tabs pattern, automatic activation): left and right arrows go to the
// previous or next tab (wrapping), Home and End to the first and last one; the tab reached is selected and
// focused. Only the selected tab is in the Tab order (tabindex 0, the others -1).

/**
 * Handles a keydown on the element with role="tablist". ids: tab ids in display order; current: id selected;
 * select(id): selects a tab. The keys handled do not reach the shortcuts of the page (arrows of the editor).
 */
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
