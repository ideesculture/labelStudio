// Modal dialogs open (Modal.vue), the most recent last: only the top one answers Escape and keeps the focus (a
// modal can open another one, as the renaming of a template from the template picker). The editor screen reads
// it to keep its shortcuts from acting on the template behind an open modal.
export const openModals = []

/** true while a modal dialog is open. */
export const modalOpen = () => openModals.length > 0

/** Adds a modal on top of the open ones. */
export function addModal(modal) {
  openModals.push(modal)
}

/** Takes a modal out of the open ones; a modal that is not in the list leaves it unchanged. */
export function removeModal(modal) {
  const i = openModals.indexOf(modal)
  if (i >= 0) openModals.splice(i, 1)
}
