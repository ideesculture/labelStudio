<script setup>
// Properties of the selected elements: nothing selected, multiple selection (align, distribute, position),
// or a single element, whose sections are in props/element/.
import { computed } from 'vue'
import {
  state, selectedEls as sel, selectedEl as el, removeSelected, duplicateSelected, align, distribute, reorder, bbox,
} from '../../store'
import { elementName } from '../../lib/template'
import { round } from '../../lib/units'
import Icon from '../Icon.vue'
import TextSlots from '../TextSlots.vue'
import NumField from '../NumField.vue'
import Section from '../Section.vue'
import Layers from './Layers.vue'
import ContentSection from './element/ContentSection.vue'
import PositionSection from './element/PositionSection.vue'
import TypographySection from './element/TypographySection.vue'
import CodeSection from './element/CodeSection.vue'
import StrokeSection from './element/StrokeSection.vue'
import ImageSection from './element/ImageSection.vue'
import BoxSection from './element/BoxSection.vue'
import { t } from '../../lib/i18n'

const isData = computed(() => el.value && ['text', 'barcode', 'qr'].includes(el.value.type))
const hasText = computed(() => el.value && (el.value.type === 'text' || (el.value.type === 'barcode' && el.value.code.showText)))
const TYPE_ICON = { text: 'text', barcode: 'barcode', qr: 'qr', line: 'line', rect: 'rect', image: 'image' }
const ALIGN_BTNS = [
  { m: 'left', icon: 'alignLeft', t: t('Align left'), tl: t('Align left on the label') },
  { m: 'hcenter', icon: 'alignHCenter', t: t('Centre horizontally'), tl: t('Centre horizontally on the label') },
  { m: 'right', icon: 'alignRight', t: t('Align right'), tl: t('Align right on the label') },
  { m: 'top', icon: 'alignTop', t: t('Align top'), tl: t('Align top on the label') },
  { m: 'vcenter', icon: 'alignVCenter', t: t('Centre vertically'), tl: t('Centre vertically on the label') },
  { m: 'bottom', icon: 'alignBottom', t: t('Align bottom'), tl: t('Align bottom on the label') },
]


const multiBox = computed(() => (sel.value.length > 1 ? bbox(sel.value) : null))
function moveMulti(axis, v) {
  const d = v - multiBox.value[axis]
  sel.value.forEach((e) => { if (!e.locked) e[axis] = round(e[axis] + d) })
}
</script>

<template>
  <div class="eprops">
    <!-- Nothing selected -->
    <div v-if="!sel.length" class="empty">
      <div class="empty-ico"><Icon name="cursor" :size="20" /></div>
      <div class="empty-t">{{ t('No element selected') }}</div>
      <div class="hint">{{ t('Click an element on the label, or draw a frame to select several.') }}
        <span><TextSlots :text="t('{key} selects everything.')"><template #key><span class="kbd">Ctrl A</span></template></TextSlots></span></div>
    </div>

    <!-- Multiple selection -->
    <template v-else-if="!el">
      <div class="ehead">
        <span class="eico"><Icon name="layers" :size="15" /></span>
        <div class="ename"><strong>{{ t('{n} elements', { n: sel.length }) }}</strong><span class="hint">{{ t('Multiple selection') }}</span></div>
        <button class="icon-btn" :title="t('Duplicate (Ctrl D)')" :aria-label="t('Duplicate (Ctrl D)')" @click="duplicateSelected"><Icon name="copy" :size="15" /></button>
        <button class="icon-btn danger" :title="t('Delete (Del)')" :aria-label="t('Delete (Del)')" @click="removeSelected"><Icon name="trash" :size="15" /></button>
      </div>
      <Section :title="t('Align and distribute')">
        <div class="row">
          <div class="btn-group">
            <button v-for="b in ALIGN_BTNS" :key="b.m" class="icon-btn" :title="b.t" :aria-label="b.t" @click="align(b.m)"><Icon :name="b.icon" :size="15" /></button>
          </div>
        </div>
        <div class="row">
          <div class="btn-group">
            <button class="icon-btn" :title="t('Distribute horizontally (3 elements or more)')"
              :aria-label="t('Distribute horizontally (3 elements or more)')"
              :disabled="sel.length < 3" @click="distribute('x')"><Icon name="distributeH" :size="15" /></button>
            <button class="icon-btn" :title="t('Distribute vertically (3 elements or more)')"
              :aria-label="t('Distribute vertically (3 elements or more)')"
              :disabled="sel.length < 3" @click="distribute('y')"><Icon name="distributeV" :size="15" /></button>
          </div>
          <span class="hint">{{ t('Aligned to the bounds of the selection') }}</span>
        </div>
      </Section>
      <Section :title="t('Position')">
        <div class="g2">
          <NumField label="X" unit="mm" :model-value="round(multiBox.x)" @update:model-value="moveMulti('x', $event)" />
          <NumField label="Y" unit="mm" :model-value="round(multiBox.y)" @update:model-value="moveMulti('y', $event)" />
        </div>
      </Section>
    </template>

    <!-- Single element -->
    <template v-else>
      <div class="ehead">
        <span class="eico"><Icon :name="TYPE_ICON[el.type]" :size="15" /></span>
        <div class="ename">
          <strong :title="elementName(el, state.template.fields)">{{ elementName(el, state.template.fields) }}</strong>
          <span class="hint">{{ { text: t('Text box'), barcode: t('Barcode'), qr: t('QR code'), line: t('Line'), rect: t('Rectangle'), image: t('Image') }[el.type] }}</span>
        </div>
        <button class="icon-btn" :title="t('Duplicate (Ctrl D)')" :aria-label="t('Duplicate (Ctrl D)')" @click="duplicateSelected"><Icon name="copy" :size="15" /></button>
        <button class="icon-btn danger" :title="t('Delete (Del)')" :aria-label="t('Delete (Del)')" @click="removeSelected"><Icon name="trash" :size="15" /></button>
      </div>

      <div class="quick">
        <div class="btn-group">
          <button v-for="b in ALIGN_BTNS" :key="b.m" class="icon-btn" :title="b.tl" :aria-label="b.tl" @click="align(b.m)"><Icon :name="b.icon" :size="15" /></button>
        </div>
        <div class="btn-group">
          <button class="icon-btn" :title="t('Bring to front')" :aria-label="t('Bring to front')" @click="reorder('front')"><Icon name="front" :size="15" /></button>
          <button class="icon-btn" :title="t('Send to back')" :aria-label="t('Send to back')" @click="reorder('back')"><Icon name="back" :size="15" /></button>
        </div>
      </div>

      <ContentSection v-if="isData" />
      <PositionSection />
      <TypographySection v-if="hasText" />
      <CodeSection v-if="el.type === 'barcode' || el.type === 'qr'" />
      <StrokeSection v-if="el.type === 'line' || el.type === 'rect'" />
      <ImageSection v-if="el.type === 'image'" />
      <BoxSection v-if="el.type !== 'line' && el.type !== 'rect'" />
    </template>

    <Layers />
  </div>
</template>

<style scoped>
.empty { padding: 28px 20px 22px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; border-bottom: 1px solid var(--border); }
.empty-ico { width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); }
.empty-t { font-weight: 600; }
.ehead { display: flex; align-items: center; gap: 8px; padding: 10px 8px 10px 12px; border-bottom: 1px solid var(--border); }
.eico { flex: none; width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); }
.ename { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.25; }
.ename strong { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }
.quick { display: flex; justify-content: space-between; padding: 8px 12px; border-bottom: 1px solid var(--border); }
</style>
