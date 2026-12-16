<script setup>
import { ref, useId, onMounted, onBeforeUnmount } from 'vue'
import Icon from './Icon.vue'
import { t } from '../lib/i18n'
import { openModals, addModal, removeModal } from '../lib/modals'
defineProps({ title: { type: String, default: undefined }, wide: Boolean })
const emit = defineEmits(['close'])

const titleId = useId()
const dialog = ref(null)
// focusInside: used by the modal above when it closes
const me = { focusInside }
// gets the focus back on close
const previous = typeof document !== 'undefined' ? document.activeElement : null

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), '
  + 'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
// Hidden elements left out
function focusables() {
  if (!dialog.value) return []
  return [...dialog.value.querySelectorAll(FOCUSABLE)].filter((el) => el.getAttribute('tabindex') !== '-1'
    && !el.closest('[hidden]') && (typeof el.checkVisibility !== 'function' || el.checkVisibility()))
}

const isTop = () => openModals[openModals.length - 1] === me

// First element of the content, else the Close button, else the modal itself
function focusInside() {
  if (!dialog.value) return
  const all = focusables()
  const target = all.find((el) => !el.closest('header')) || all[0] || dialog.value
  target.focus()
}

function onKey(e) {
  if (!isTop()) return
  if (e.key === 'Escape') {
    e.stopPropagation()
    emit('close')
  } else if (e.key === 'Tab') {
    // focus trap
    const list = focusables()
    if (!list.length) { e.preventDefault(); dialog.value?.focus(); return }
    const first = list[0]
    const last = list[list.length - 1]
    const inside = dialog.value.contains(document.activeElement)
    if (e.shiftKey && (!inside || document.activeElement === first || document.activeElement === dialog.value)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
      e.preventDefault()
      first.focus()
    }
  }
}
// The focus stays in the modal on top
function onFocusIn(e) {
  if (isTop() && dialog.value && !dialog.value.contains(e.target)) dialog.value.focus()
}

// Removing the focused element would drop the focus on the page behind
let observer = null
function onContentChange() {
  if (isTop() && dialog.value && !dialog.value.contains(document.activeElement)) focusInside()
}

onMounted(() => {
  addModal(me)
  window.addEventListener('keydown', onKey, true)
  document.addEventListener('focusin', onFocusIn)
  observer = new MutationObserver(onContentChange)
  observer.observe(dialog.value, { childList: true, subtree: true })
  const autofocus = dialog.value.querySelector('[autofocus]')
  if (autofocus) autofocus.focus()
  else focusInside()
})
onBeforeUnmount(() => {
  removeModal(me)
  window.removeEventListener('keydown', onKey, true)
  document.removeEventListener('focusin', onFocusIn)
  observer?.disconnect()
  // back to the previous element or, if it is gone, to the modal below
  if (previous && previous !== document.body && previous.isConnected && typeof previous.focus === 'function') previous.focus()
  else openModals[openModals.length - 1]?.focusInside()
})
</script>

<template>
  <Teleport to="body">
    <div class="backdrop" @pointerdown.self="emit('close')">
      <div ref="dialog" class="modal" :class="{ wide }" role="dialog" aria-modal="true" :aria-labelledby="titleId" tabindex="-1">
        <header>
          <h2 :id="titleId">{{ title }}</h2>
          <button class="icon-btn" :title="t('Close (Esc)')" :aria-label="t('Close')" @click="emit('close')"><Icon name="x" /></button>
        </header>
        <div class="mbody scroll"><slot /></div>
        <footer v-if="$slots.footer"><slot name="footer" /></footer>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.backdrop { position: fixed; inset: 0; z-index: 200; background: rgba(20, 24, 31, .38); display: grid; place-items: center; padding: 24px; }
.modal {
  width: min(460px, 100%); max-height: calc(100vh - 48px); display: flex; flex-direction: column;
  background: var(--panel); border-radius: 10px; box-shadow: 0 24px 64px rgba(16, 24, 40, .28);
  font-size: 13px; outline: none;
}
.modal.wide { width: min(1080px, 100%); height: min(760px, calc(100vh - 48px)); }
header { display: flex; align-items: center; padding: 14px 14px 10px 20px; }
h2 { flex: 1; margin: 0; font-size: 16px; font-weight: 650; }
.mbody { flex: 1; min-height: 0; overflow: auto; padding: 4px 20px 16px; }
footer { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 20px; border-top: 1px solid var(--border); }
footer :deep(.btn) { height: 32px; padding: 0 14px; }
</style>
