<script setup>
import { computed } from 'vue'
import { state } from '../store'
import Icon from './Icon.vue'
import ElementProps from './props/ElementProps.vue'
import LabelProps from './props/LabelProps.vue'
import SheetProps from './props/SheetProps.vue'
import { t } from '../lib/i18n'

const TABS = [
  { id: 'element', label: t('Element'), icon: 'cursor' },
  { id: 'label', label: t('Label'), icon: 'label' },
  { id: 'sheet', label: t('Sheet'), icon: 'sheet' },
]
const n = computed(() => state.ui.selected.length)
</script>

<template>
  <aside class="props">
    <nav class="tabs" role="tablist">
      <button v-for="tab in TABS" :key="tab.id" role="tab" :aria-selected="state.ui.panelTab === tab.id"
        :class="{ on: state.ui.panelTab === tab.id }" @click="state.ui.panelTab = tab.id">
        <Icon :name="tab.icon" :size="14" />
        <span>{{ tab.label }}</span>
        <span v-if="tab.id === 'element' && n" class="badge">{{ n }}</span>
      </button>
      <button class="icon-btn sm close" :title="t('Collapse the panel')" @click="state.ui.panelOpen = false"><Icon name="chevronRight" :size="14" /></button>
    </nav>
    <div class="body scroll">
      <ElementProps v-if="state.ui.panelTab === 'element'" />
      <LabelProps v-else-if="state.ui.panelTab === 'label'" />
      <SheetProps v-else />
    </div>
  </aside>
</template>

<style scoped>
.props { width: 300px; flex: none; display: flex; flex-direction: column; min-height: 0; background: var(--panel); border-left: 1px solid var(--border); }
.tabs { display: flex; align-items: stretch; height: 38px; padding: 0 4px 0 6px; border-bottom: 1px solid var(--border); gap: 2px; }
.tabs > button:not(.close) {
  position: relative; display: inline-flex; align-items: center; gap: 5px; padding: 0 9px;
  border: 0; background: transparent; color: var(--text-2); font-weight: 500;
}
.tabs > button:not(.close):hover { color: var(--text); }
.tabs > button.on { color: var(--accent); }
.tabs > button.on::after { content: ''; position: absolute; left: 6px; right: 6px; bottom: -1px; height: 2px; border-radius: 2px; background: var(--accent); }
.badge { font-size: 10px; font-weight: 700; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; background: var(--accent); color: #fff; display: grid; place-items: center; }
.close { margin-left: auto; align-self: center; }
.body { flex: 1; min-height: 0; overflow-y: auto; }
</style>
