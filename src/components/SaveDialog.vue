<script setup>
import { ref, computed, useId } from 'vue'
import { canWrite, spaces } from '../lib/library'
import Icon from './Icon.vue'
import Modal from './Modal.vue'
import { t } from '../lib/i18n'

const props = defineProps({ name: { type: String, default: '' }, title: { type: String, default: t('Save template') } })
const emit = defineEmits(['save', 'close'])

const nm = ref(props.name)
const uid = useId()
const scope = ref('personal')
// Several groups: the recipient group is chosen here
const groupId = ref(spaces.myGroups[0]?.id ?? null)
const DESTS = computed(() => [
  { id: 'personal', icon: 'user', label: t('My templates'), hint: t('Visible only to you') },
  ...(canWrite('national') ? [
    // when the user has no group, only "the whole database" is offered
    ...(spaces.hasGroup ? [{ id: 'region', icon: 'pin', label: t('Shared · {scope}', { scope: spaces.wording.group }), hint: spaces.groupDetail }] : []),
    { id: 'national', icon: 'globe', label: t('Shared · {scope}', { scope: spaces.wording.all }), hint: spaces.wording.allHint },
  ] : []),
])
function submit() {
  if (!nm.value.trim()) return
  emit('save', { name: nm.value.trim(), scope: scope.value, groupId: scope.value === 'region' ? groupId.value : null })
}
</script>

<template>
  <Modal :title="title" @close="emit('close')">
    <div class="form">
      <label class="fl" :for="uid + '-name'">{{ t('Template name') }}</label>
      <input :id="uid + '-name'" v-model="nm" class="input big" autofocus spellcheck="false" @keydown.enter="submit" />
      <div :id="uid + '-dest'" class="fl">{{ t('Save to') }}</div>
      <div class="dests" role="radiogroup" :aria-labelledby="uid + '-dest'">
        <label v-for="d in DESTS" :key="d.id" class="dest" :class="{ on: scope === d.id }">
          <input v-model="scope" type="radio" name="dest" :value="d.id" />
          <span class="dico"><Icon :name="d.icon" :size="16" /></span>
          <span class="dtxt"><strong>{{ d.label }}</strong><span>{{ d.hint }}</span></span>
        </label>
      </div>
      <template v-if="scope === 'region' && spaces.myGroups.length > 1">
        <label class="fl" for="ls-save-group">{{ t('Group') }}</label>
        <select id="ls-save-group" v-model="groupId" class="input">
          <option v-for="g in spaces.myGroups" :key="g.id" :value="g.id">{{ g.name }}{{ g.code ? ` (${g.code})` : '' }}</option>
        </select>
      </template>
      <p v-if="!canWrite('national')" class="hint">
        <Icon name="info" :size="12" style="display:inline;vertical-align:-2px" />
        {{ t('Shared templates ({names}) are managed by administrators.', { names: spaces.sharedNames }) }}
      </p>
    </div>
    <template #footer>
      <button class="btn ghost" @click="emit('close')">{{ t('Cancel') }}</button>
      <button class="btn primary" :disabled="!nm.trim()" @click="submit"><Icon name="save" :size="15" />{{ t('Save') }}</button>
    </template>
  </Modal>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 8px; }
.fl { font-weight: 600; font-size: 12.5px; margin-top: 6px; }
.input.big { height: 34px; font-size: 13px; }
.dests { display: flex; flex-direction: column; gap: 6px; }
.dest { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border: 1px solid var(--border-strong); border-radius: 8px; cursor: pointer; }
.dest:hover { border-color: #aeb6c0; }
/* the radio button itself is invisible: the focus is shown on its card */
.dest:has(input:focus-visible) { outline: 2px solid var(--accent); outline-offset: 1px; }
.dest.on { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent); }
.dest input { position: absolute; opacity: 0; }
.dico { width: 30px; height: 30px; border-radius: 7px; display: grid; place-items: center; background: #eef0f3; color: var(--text-2); flex: none; }
.dest.on .dico { background: var(--accent); color: #fff; }
.dtxt { display: flex; flex-direction: column; }
.dtxt span { font-size: 12px; color: var(--text-2); }
</style>
