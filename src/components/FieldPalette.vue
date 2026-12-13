<script setup>
import { ref, computed, reactive } from 'vue'
import { sampleValue } from '../lib/fields'
import { DEMO_CODE_SOURCE } from '../data/demo'
import { paletteGroups, catalog, reloadCatalog } from '../lib/catalog'
import { norm } from '../lib/text'
import { state, records, addField, addImage, registerImage, removeImage, IMAGE_MAX_BYTES } from '../store'
import Icon from './Icon.vue'
import { reportError } from '../errors'
import { t } from '../lib/i18n'

const q = ref('')
const imgOver = ref(false)
const imgError = ref('')
const fileInput = ref(null)
const collapsed = reactive({})
const record = computed(() => records[state.ui.record] || records[0])

const KIND_ICON = { text: 'text', date: 'calendar', free: 'text', barcode: 'barcode', qr: 'qr', line: 'line', rect: 'rect' }

const used = computed(() => new Set(state.template.elements.map((e) => e.source).filter(Boolean)))

function sample(f) {
  const kind = f.kind || 'text'
  if (kind === 'line') return t('Horizontal or vertical line')
  if (kind === 'rect') return t('Frame, coloured background')
  // codes: value of their default source (demo); the plugin sets it when the code is added
  if (kind === 'barcode' || kind === 'qr') return DEMO_CODE_SOURCE ? sampleValue(DEMO_CODE_SOURCE, record.value) : ''
  return sampleValue(f.key, record.value)
}

const groups = computed(() => {
  const n = norm(q.value.trim())
  return paletteGroups.value.map((g) => ({
    ...g,
    fields: g.fields.filter((f) => !n || norm(f.label).includes(n) || norm(sample(f)).includes(n) || norm(f.key).includes(n)),
  })).filter((g) => g.fields.length)
})
const count = computed(() => groups.value.reduce((a, g) => a + g.fields.length, 0))
const isOpen = (g) => !!q.value.trim() || !collapsed[g.id]

// JPEG only, at most 200 KB (IMAGE_MAX_BYTES): checked on type, extension and file signature (FF D8 FF)
async function importFiles(files) {
  imgError.value = ''
  for (const file of files) {
    const okName = /\.jpe?g$/i.test(file.name)
    if (file.type !== 'image/jpeg' || !okName) { imgError.value = t('“{name}”: only the JPEG format is accepted.', { name: file.name }); continue }
    if (file.size > IMAGE_MAX_BYTES) { imgError.value = t('“{name}” is {kb} KB: the maximum is 200 KB.', { name: file.name, kb: Math.round(file.size / 1024) }); continue }
    const head = new Uint8Array(await file.slice(0, 3).arrayBuffer())
    if (head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) { imgError.value = t('“{name}” is not a real JPEG file.', { name: file.name }); continue }
    const src = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file) })
    const dim = await new Promise((res) => { const im = new Image(); im.onload = () => res({ width: im.naturalWidth, height: im.naturalHeight }); im.onerror = () => res(null); im.src = src })
    if (!dim) { imgError.value = t('“{name}” cannot be read.', { name: file.name }); continue }
    registerImage({ name: file.name, src, ...dim })
  }
}
// Unexpected failure (file unreadable while being read…): reported, the images already added stay
function importSafely(files) {
  importFiles(files).catch((err) => reportError(err, t('The image could not be added.'), 'FieldPalette.importFiles'))
}
function onImgDrop(e) { imgOver.value = false; importSafely([...(e.dataTransfer.files || [])]) }
function onImgPick(e) { importSafely([...(e.target.files || [])]); e.target.value = '' }
function onImgDragStart(img, e) {
  state.ui.mode = 'fields'
  e.dataTransfer.setData('text/x-image', img.id)
  e.dataTransfer.effectAllowed = 'copy'
}
function placeImage(img) { addImage(img.id) }

function onDragStart(f, e) {
  // Show field names while dragging, so a field already on the label is easy to spot
  state.ui.mode = 'fields'
  e.dataTransfer.setData('text/x-field', f.key)
  e.dataTransfer.setData('text/plain', f.label)
  e.dataTransfer.effectAllowed = 'copy'
}
function add(f) {
  state.ui.mode = 'fields'
  if (state.ui.view !== 'label') state.ui.view = 'label'
  addField(f.key)
}
function allToggle() {
  const anyOpen = paletteGroups.value.some((g) => !collapsed[g.id])
  paletteGroups.value.forEach((g) => { collapsed[g.id] = anyOpen })
}
</script>

<template>
  <aside class="palette">
    <div class="head">
      <div class="title">
        <span>{{ t('Fields') }}</span>
        <span class="count">{{ count }}</span>
        <span class="spacer"></span>
        <button class="icon-btn sm" :title="t('Collapse / expand all')" :aria-label="t('Collapse / expand all')" @click="allToggle"><Icon name="layers" :size="14" /></button>
      </div>
      <label class="search">
        <Icon name="search" :size="14" />
        <input v-model="q" :placeholder="t('Search for a field or a value')" :aria-label="t('Search for a field or a value')" spellcheck="false" @keydown.esc="q = ''" />
        <button v-if="q" class="icon-btn sm" :title="t('Clear')" :aria-label="t('Clear')" @click="q = ''"><Icon name="x" :size="12" /></button>
      </label>
    </div>

    <div class="list scroll">
      <div v-if="catalog.loading" class="cstate">{{ t('Loading the fields…') }}</div>
      <div v-else-if="catalog.error" class="cstate err">
        <Icon name="warning" :size="13" />
        <span>{{ t('The fields could not be loaded: {message}', { message: catalog.error.message }) }}
          <button class="link-btn" @click="reloadCatalog">{{ t('Retry') }}</button></span>
      </div>
      <div v-for="g in groups" :key="g.id" class="group">
        <button class="ghead" :aria-expanded="isOpen(g)" @click="collapsed[g.id] = !collapsed[g.id]">
          <Icon :name="isOpen(g) ? 'chevronDown' : 'chevronRight'" :size="12" :stroke="2.2" class="chev" />
          <Icon :name="g.icon" :size="14" class="gicon" />
          <span class="gname">{{ g.label }}</span>
          <span class="gcount">{{ g.fields.length }}</span>
        </button>
        <ul v-show="isOpen(g)" class="fields">
          <li v-for="f in g.fields" :key="f.key" class="field" draggable="true" tabindex="0"
            :title="t('Drag onto the label — double-click or Enter to add at the centre')"
            @dragstart="onDragStart(f, $event)" @dblclick="add(f)" @keydown.enter="add(f)">
            <span class="ficon"><Icon :name="KIND_ICON[f.kind || 'text']" :size="13" /></span>
            <span class="ftext">
              <span class="flabel"><span class="fltxt">{{ f.label }}</span><span v-if="used.has(f.key)" class="used"
                :aria-label="t('Field already on the label')"
                :data-tip="t('Field already on the label')"></span></span>
              <span class="fsample">{{ sample(f) || '—' }}</span>
            </span>
            <span class="grip"><Icon name="grip" :size="14" :stroke="2.6" /></span>
          </li>
        </ul>
      </div>
      <div v-if="!groups.length" class="none">{{ t('No field matches “{q}”.', { q }) }}</div>
    </div>

    <div class="images">
      <div class="dz" :class="{ over: imgOver }" role="button" tabindex="0"
        @dragover.prevent="imgOver = $event.dataTransfer.types.includes('Files')" @dragleave="imgOver = false" @drop.prevent="onImgDrop"
        @click="fileInput.click()" @keydown.enter="fileInput.click()">
        <Icon name="image" :size="18" />
        <span><strong>{{ t('Drop an image') }}</strong><br><span class="dzh">{{ t('JPEG only, 200 KB maximum') }}</span></span>
        <input ref="fileInput" type="file" accept=".jpg,.jpeg,image/jpeg" multiple hidden @change="onImgPick" />
      </div>
      <p v-if="imgError" class="dzerr">{{ imgError }}</p>
      <ul v-if="state.template.images && state.template.images.length" class="thumbs">
        <li v-for="img in state.template.images" :key="img.id" draggable="true" :title="t('{name} — drag onto the label', { name: img.name })"
          @dragstart="onImgDragStart(img, $event)" @dblclick="placeImage(img)">
          <img :src="img.src" alt="" />
          <span class="tn">{{ img.name }}</span>
          <button class="icon-btn sm" :title="t('Remove the image (and its occurrences on the label)')"
            :aria-label="t('Remove the image (and its occurrences on the label)')"
            @click.stop="removeImage(img.id)"><Icon name="x" :size="12" /></button>
        </li>
      </ul>
    </div>

    <div class="foot">
      <Icon name="info" :size="13" />
      <span>{{ t('Drag a field onto the label, or double-click to add it at the centre.') }}</span>
    </div>
  </aside>
</template>

<style scoped>
.palette { display: flex; flex-direction: column; min-height: 0; min-width: 0; background: var(--panel); border-right: 1px solid var(--border); }
.head { padding: 10px 10px 8px; border-bottom: 1px solid var(--border); display: flex; flex-direction: column; gap: 8px; }
.title { display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 12.5px; }
.count { font-size: 10.5px; font-weight: 600; color: var(--text-3); background: #eef0f3; border-radius: 8px; padding: 0 6px; }
.search {
  display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 4px 0 8px;
  border: 1px solid var(--border-strong); border-radius: var(--radius); color: var(--text-3); background: var(--panel);
}
.search:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft-2); color: var(--accent); }
.search input { flex: 1; min-width: 0; border: 0; outline: none; background: transparent; color: var(--text); }
.search input::placeholder { color: var(--text-3); }

.list { flex: 1; min-height: 0; padding: 4px 6px 10px; }
.group + .group { margin-top: 2px; }
.ghead {
  display: flex; align-items: center; gap: 6px; width: 100%; height: 32px; padding: 0 6px;
  border: 0; background: transparent; border-radius: var(--radius-sm);
  font-weight: 600; font-size: 14px; color: var(--text);
}
.ghead:hover { background: var(--panel-2); }
.chev { color: var(--text-3); }
.gicon { color: var(--text-2); }
.gname { flex: 1; text-align: left; }
.gcount { font-size: 10.5px; color: var(--text-3); font-weight: 500; }

.fields { list-style: none; margin: 0 0 4px; padding: 0 0 0 10px; }
.field {
  display: flex; align-items: center; gap: 8px; padding: 3px 6px 3px 6px; margin: 1px 0;
  border: 1px solid transparent; border-radius: var(--radius-sm);
  cursor: grab; user-select: none; transition: background .1s, border-color .1s;
}
.field:hover { background: var(--accent-soft); border-color: rgba(36, 86, 214, .18); }
.field:active { cursor: grabbing; }
.field:focus-visible { outline: 2px solid var(--accent); outline-offset: -1px; }
.ficon {
  flex: none; width: 24px; height: 24px; border-radius: 5px; display: grid; place-items: center;
  background: #eef0f3; color: var(--text-2);
}
.field:hover .ficon { background: #fff; color: var(--accent); }
.ftext { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.25; }
.flabel { font-size: 15px; font-weight: 500; display: flex; align-items: center; gap: 5px; min-width: 0; }
.fltxt { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.used {
  flex: none; position: relative; width: 6px; height: 6px; border-radius: 50%; background: var(--accent);
  /* larger invisible hover target around the dot */
  outline: 6px solid transparent; cursor: help;
}
.used:hover::after {
  content: attr(data-tip); position: absolute; left: 50%; bottom: calc(100% + 8px); transform: translateX(-50%);
  white-space: nowrap; padding: 4px 8px; border-radius: 5px; background: #1f2430; color: #fff;
  font-size: 11.5px; font-weight: 500; line-height: 1.2; pointer-events: none; z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .18);
}
.fsample { font-size: 11px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.grip { flex: none; color: var(--text-3); opacity: 0; transition: opacity .1s; }
.field:hover .grip { opacity: 1; }
.none { padding: 18px 10px; color: var(--text-3); text-align: center; }
.cstate { display: flex; gap: 6px; align-items: flex-start; padding: 8px 8px 6px; color: var(--text-3); font-size: 12px; }
.cstate.err { color: var(--danger); }
.link-btn { border: 0; padding: 0; background: transparent; color: inherit; font: inherit; text-decoration: underline; cursor: pointer; }
.foot {
  display: flex; gap: 6px; align-items: flex-start; padding: 8px 12px;
  border-top: 1px solid var(--border); color: var(--text-3); font-size: 11px; line-height: 1.35;
}
.foot .icon { margin-top: 1px; }
.images { border-top: 1px solid var(--border); padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; }
.dz {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px; border: 1.5px dashed var(--border-strong, #c9ced8);
  border-radius: var(--radius-sm); color: var(--text-2); cursor: pointer; font-size: 12px; line-height: 1.3;
}
.dz:hover, .dz:focus-visible, .dz.over { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); outline: none; }
.dzh { font-size: 11px; color: var(--text-3); }
.dzerr { margin: 0; font-size: 11.5px; color: #b42318; }
.thumbs { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; max-height: 120px; overflow: auto; }
.thumbs li { display: flex; align-items: center; gap: 8px; padding: 3px 4px; border-radius: var(--radius-sm); cursor: grab; }
.thumbs li:hover { background: var(--accent-soft); }
.thumbs img { width: 32px; height: 24px; object-fit: contain; background: #fff; border: 1px solid var(--border); border-radius: 3px; flex: none; }
.tn { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 12px; }
</style>
