// Open modals, the most recent last: only the top one answers Escape and keeps the focus
export const openModals = []

export const modalOpen = () => openModals.length > 0

export function addModal(modal) {
  openModals.push(modal)
}

export function removeModal(modal) {
  const i = openModals.indexOf(modal)
  if (i >= 0) openModals.splice(i, 1)
}
