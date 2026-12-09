<script setup>
import { imageById } from '../store'
import { computed, ref, watch, nextTick, onMounted, onBeforeUnmount, inject } from 'vue'
import { fontCss } from '../data/fonts.js'
import { fieldLabel, sampleValue } from '../data/catalog.js'
import { barcodePattern, qrPattern } from '../lib/codes.js'

const props = defineProps({
  el: { type: Object, required: true },
  record: { type: Object, default: null },
  mode: { type: String, default: 'filled' },
})

const s = computed(() => props.el.style)
const imgLib = inject('labelImages', null)
const imgSrc = computed(() => {
  if (props.el.type !== 'image') return null
  const lib = imgLib?.value
  const img = lib ? lib.find((i) => i.id === props.el.imageId) : imageById(props.el.imageId)
  return img?.src || null
})
const isText = computed(() => props.el.type === 'text')
const placeholder = computed(() => props.mode === 'fields' && props.el.source !== 'free')

const value = computed(() => {
  const el = props.el
  if (el.type === 'line' || el.type === 'rect') return ''
  if (el.source === 'free') return el.text || ''
  if (placeholder.value) return `{${fieldLabel(el.source)}}`
  return sampleValue(el.source, props.record)
})

const box = ref(null)
const inner = ref(null)
const fitSize = ref(null)
const shrinking = computed(() => isText.value && (s.value.fit === 'shrink' || s.value.fit === 'shrinkLine'))
const singleLine = computed(() => s.value.fit === 'nowrap' || s.value.fit === 'shrinkLine')

// Auto-fit: decrease the font size until the text fits in the box
async function refit() {
  if (!shrinking.value) { fitSize.value = null; return }
  await nextTick()
  const b = box.value
  const i = inner.value
  if (!b || !i) return
  const cs = getComputedStyle(b)
  const availH = b.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
  let size = s.value.size
  i.style.fontSize = size + 'pt'
  let guard = 0
  while (size > 2 && guard++ < 400 && (i.scrollHeight > availH + 0.5 || i.scrollWidth > i.clientWidth + 0.5)) {
    size = Math.round((size - 0.25) * 100) / 100
    i.style.fontSize = size + 'pt'
  }
  fitSize.value = size
}

watch(
  () => [value.value, props.el.prefix, JSON.stringify(s.value), props.el.w, props.el.h, props.el.type],
  refit,
)
const onFonts = () => refit()
onMounted(() => {
  refit()
  document.fonts?.addEventListener?.('loadingdone', onFonts)
  document.fonts?.ready?.then(onFonts)
})
onBeforeUnmount(() => document.fonts?.removeEventListener?.('loadingdone', onFonts))

const JUSTIFY = { top: 'flex-start', middle: 'center', bottom: 'flex-end' }

const boxStyle = computed(() => {
  const el = props.el
  const st = s.value
  const base = {
    left: el.x + 'mm', top: el.y + 'mm', width: el.w + 'mm', height: el.h + 'mm',
  }
  if (el.type === 'line') return base
  if (el.type === 'rect') {
    const sh = el.shape
    return {
      ...base,
      border: sh.strokeWidth > 0 ? `${sh.strokeWidth}mm ${sh.dash} ${sh.strokeColor}` : 'none',
      background: sh.fill || 'transparent',
      borderRadius: st.radius + 'mm',
    }
  }
  return {
    ...base,
    padding: st.padding + 'mm',
    background: st.bg || 'transparent',
    border: st.borderWidth > 0 ? `${st.borderWidth}mm solid ${st.borderColor}` : 'none',
    borderRadius: st.radius + 'mm',
    color: st.color,
    fontFamily: fontCss(st.font),
    fontWeight: st.weight,
    fontStyle: st.italic ? 'italic' : 'normal',
    justifyContent: JUSTIFY[st.valign] || 'center',
  }
})

const textStyle = computed(() => {
  const st = s.value
  return {
    fontSize: (fitSize.value ?? st.size) + 'pt',
    lineHeight: st.lineHeight,
    letterSpacing: st.letterSpacing ? st.letterSpacing + 'pt' : undefined,
    textAlign: st.align,
    textTransform: st.uppercase ? 'uppercase' : 'none',
    whiteSpace: singleLine.value ? 'nowrap' : 'pre-wrap',
    textOverflow: s.value.fit === 'nowrap' ? 'ellipsis' : 'clip',
  }
})

const bar = computed(() => (props.el.type === 'barcode' ? barcodePattern(value.value) : null))
const qr = computed(() => (props.el.type === 'qr' ? qrPattern(value.value) : null))

const lineStyle = computed(() => {
  const el = props.el
  const sh = el.shape
  const horiz = el.w >= el.h
  const b = `${sh.strokeWidth}mm ${sh.dash} ${sh.strokeColor}`
  return horiz
    ? { left: 0, right: 0, top: '50%', borderTop: b, transform: `translateY(-${sh.strokeWidth / 2}mm)` }
    : { top: 0, bottom: 0, left: '50%', borderLeft: b, transform: `translateX(-${sh.strokeWidth / 2}mm)` }
})
</script>

<template>
  <div ref="box" class="el" :class="['t-' + el.type, { ph: placeholder && el.type !== 'line' && el.type !== 'rect' }]" :style="boxStyle">
    <template v-if="el.type === 'text'">
      <div ref="inner" class="txt" :style="textStyle"><span v-if="el.prefix" class="pre">{{ el.prefix }}</span>{{ value }}</div>
    </template>

    <template v-else-if="el.type === 'barcode'">
      <svg class="bars" :viewBox="`0 0 ${bar.modules} 100`" preserveAspectRatio="none" shape-rendering="crispEdges">
        <path :d="bar.path" :fill="s.color" />
      </svg>
      <div v-if="el.code.showText" class="code-txt" :style="{ fontSize: s.size + 'pt', textAlign: s.align, lineHeight: 1.1 }">{{ value }}</div>
    </template>

    <template v-else-if="el.type === 'qr'">
      <svg class="qr" :viewBox="`0 0 ${qr.size} ${qr.size}`" preserveAspectRatio="xMidYMid meet" shape-rendering="crispEdges">
        <path :d="qr.path" :fill="s.color" />
      </svg>
    </template>

    <div v-else-if="el.type === 'line'" class="ln" :style="lineStyle"></div>

    <img v-else-if="el.type === 'image' && imgSrc" class="img" :src="imgSrc" alt="" draggable="false" :style="{ objectFit: el.fit === 'stretch' ? 'fill' : (el.fit || 'contain') }" />
    <div v-else-if="el.type === 'image'" class="img-missing">Image introuvable</div>
  </div>
</template>

<style scoped>
.img { width: 100%; height: 100%; display: block; flex: 1; min-height: 0; pointer-events: none; }
.img-missing { flex: 1; display: grid; place-items: center; font-size: 8px; color: #b42318; background: #fff4f2; }
.el { position: absolute; box-sizing: border-box; overflow: hidden; display: flex; flex-direction: column; }
.txt { width: 100%; overflow: hidden; overflow-wrap: anywhere; flex: none; max-height: 100%; }
.t-text.ph .txt, .t-barcode.ph .code-txt { color: #2456d6; }
.t-text.ph { background-image: linear-gradient(rgba(36, 86, 214, .07), rgba(36, 86, 214, .07)); }
.bars { flex: 1; min-height: 0; width: 100%; display: block; }
.code-txt { flex: none; white-space: nowrap; overflow: hidden; text-overflow: clip; padding-top: .15mm; letter-spacing: .02em; }
.qr { width: 100%; height: 100%; display: block; }
.t-line { overflow: visible; }
.ln { position: absolute; height: 0; width: 0; }
</style>
