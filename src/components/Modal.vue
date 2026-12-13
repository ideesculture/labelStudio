<script setup>
import { ref, useId, onMounted, onBeforeUnmount } from 'vue'
import Icon from './Icon.vue'
import { t } from '../lib/i18n'
import { openModals, addModal, removeModal } from '../lib/modals'
defineProps({ title: { type: String, default: undefined }, wide: Boolean })
const emit = defineEmits(['close'])

const titleId = useId()
const dialog = ref(null)
// Entry in the list of open modals; focusInside is used by the modal above it when it closes
const me = { focusInside }
// Element that had the focus before the modal opened: given back the focus when it closes
const previous = typeof document !== 'undefined' ? document.activeElement : null

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), '
  + 'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
// Elements of the modal reachable with Tab, in order (hidden ones left out)
function focusables() {
  if (!dialog.value) return []
  return [...dialog.value.querySelectorAll(FOCUSABLE)].filter((el) => el.getAttribute('tabindex') !== '-1'
    && !el.closest('[hidden]') && (typeof el.checkVisibility !== 'function' || el.checkVisibility()))
}

const isTop = () => openModals[openModals.length - 1] === me

// Focus given to the first element of the content, otherwise to the first element (Close button), otherwise to
// the modal itself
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
    // focus trap: Tab after the last element goes back to the first one, Shift+Tab before the first to the last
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
// Focus moved outside the modal on top (click on the page behind is not possible: the backdrop covers it)
function onFocusIn(e) {
  if (isTop() && dialog.value && !dialog.value.contains(e.target)) dialog.value.focus()
}

// Focused element removed from the modal (a template card deleted in the picker…): the focus would fall on the
// page behind; it is brought back into the modal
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
  // Initial focus: the field marked autofocus, otherwise as focusInside
  const autofocus = dialog.value.querySelector('[autofocus]')
  if (autofocus) autofocus.focus()
  else focusInside()
})
onBeforeUnmount(() => {
  removeModal(me)
  window.removeEventListener('keydown', onKey, true)
  document.removeEventListener('focusin', onFocusIn)
  observer?.disconnect()
  // Focus given back to the element that had it before; when that element is gone, to the modal below if any
  // (otherwise it stays on the page)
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
