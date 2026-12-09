<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 16 },
  stroke: { type: [Number, String], default: 1.75 },
})

// 24 × 24 stroke icons; each entry is a list of path definitions
const ICONS = {
  close: ['M6 6l12 12', 'M18 6 6 18'],
  refresh: ['M20 11a8 8 0 0 0-14.9-3.9L4 8', 'M4 4v4h4', 'M4 13a8 8 0 0 0 14.9 3.9L20 16', 'M20 20v-4h-4'],
  clock: ['M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z', 'M12 7v5l3 2'],
  globe: ['M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z', 'M3 12h18', 'M12 3a14 14 0 0 1 0 18', 'M12 3a14 14 0 0 0 0 18'],
  user: ['M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z', 'M4 21a8 8 0 0 1 16 0'],
  users: ['M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z', 'M2 21a7 7 0 0 1 14 0', 'M16 4.5a3.5 3.5 0 0 1 0 7', 'M18 14.5a6 6 0 0 1 4 6.5'],
  file: ['M14 3H6v18h12V7z', 'M14 3v4h4', 'M9 13h6', 'M9 17h6'],
  fileUp: ['M14 3H6v18h12V7z', 'M14 3v4h4', 'M12 18v-6', 'm9 14.5 3-3 3 3'],
  save: ['M5 3h11l3 3v15H5z', 'M8 3v5h7V3', 'M8 21v-7h8v7'],
  folder: ['M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
  edit: ['M4 20h4L19 9l-4-4L4 16z', 'm13.5 6.5 4 4'],
  arrowLeft: ['M19 12H5', 'm11 18-6-6 6-6'],
  shield: ['M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z', 'm9 12 2 2 4-4'],
  more: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  flask: ['M9 3h6', 'M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3', 'M7 15h10'],
  undo: ['M9 14 4 9l5-5', 'M4 9h10.5a5.5 5.5 0 0 1 0 11H11'],
  redo: ['m15 14 5-5-5-5', 'M20 9H9.5a5.5 5.5 0 0 0 0 11H13'],
  label: ['M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z', 'M7.5 9.5h6', 'M7.5 13h9', 'M7.5 16h4'],
  sheet: ['M5 3h14v18H5z', 'M5 9h14', 'M5 15h14', 'M12 3v18'],
  eye: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z', 'M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'],
  eyeOff: ['M3 3l18 18', 'M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8', 'M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6', 'M9.9 9.9a3 3 0 0 0 4.2 4.2'],
  braces: ['M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1', 'M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1'],
  print: ['M6 9V3h12v6', 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2', 'M6 14h12v7H6z'],
  download: ['M12 3v12', 'm7 10 5 5 5-5', 'M5 21h14'],
  image: ['M4 5h16v14H4z', 'm4 16 5-5 4 4 3-3 4 4', 'M15.5 8.5h.01'],
  upload: ['M12 16V4', 'm7 9 5-5 5 5', 'M5 20h14'],
  panel: ['M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M15 3v18'],
  grid: ['M3 3h18v18H3z', 'M3 9h18', 'M3 15h18', 'M9 3v18', 'M15 3v18'],
  magnet: ['m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15', 'm5 8 4 4', 'm12 15 4 4'],
  guides: ['M3 7h18', 'M7 3v18', 'M12 12h8v8h-8z'],
  zoomIn: ['M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z', 'm21 21-5-5', 'M11 8v6', 'M8 11h6'],
  zoomOut: ['M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z', 'm21 21-5-5', 'M8 11h6'],
  fit: ['M8 3H5a2 2 0 0 0-2 2v3', 'M21 8V5a2 2 0 0 0-2-2h-3', 'M3 16v3a2 2 0 0 0 2 2h3', 'M16 21h3a2 2 0 0 0 2-2v-3'],
  actual: ['M3 5h18v14H3z', 'M8 9v6', 'M12 10.5v.01', 'M12 13.5v.01', 'M16 9v6'],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z', 'm21 21-4.3-4.3'],
  chevronDown: ['m6 9 6 6 6-6'],
  chevronRight: ['m9 18 6-6-6-6'],
  chevronLeft: ['m15 18-6-6 6-6'],
  chevronUp: ['m18 15-6-6-6 6'],
  text: ['M4 7V4h16v3', 'M9 20h6', 'M12 4v16'],
  calendar: ['M4 5h16v16H4z', 'M16 3v4', 'M8 3v4', 'M4 10h16'],
  barcode: ['M3 5v14', 'M6.5 5v14', 'M9 5v14', 'M13 5v14', 'M15.5 5v14', 'M18 5v14', 'M21 5v14'],
  qr: ['M3 3h7v7H3z', 'M14 3h7v7h-7z', 'M3 14h7v7H3z', 'M14 14h3v3h-3z', 'M20.5 14v.01', 'M14 20.5h.01', 'M17.5 20.5H21v-3.5'],
  line: ['M3 12h18'],
  rect: ['M4 6h16v12H4z'],
  flag: ['M5 22V4', 'M5 4h12.5l-2.5 4.5 2.5 4.5H5'],
  box: ['M21 8 12 3 3 8v8l9 5 9-5z', 'm3 8 9 5 9-5', 'M12 13v8'],
  shard: ['M7 3h10l-1.5 5 2.5 13H6l2.5-13z', 'M8.5 8h7'],
  pin: ['M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z', 'M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z'],
  shapes: ['M8.3 3 13.6 12H3z', 'M14 14h7v7h-7z', 'M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z'],
  layers: ['m12 3 9 5-9 5-9-5z', 'm3 13 9 5 9-5'],
  trash: ['M3 6h18', 'M8 6V4h8v2', 'M6 6l1 15h10l1-15', 'M10 11v6', 'M14 11v6'],
  copy: ['M9 9h12v12H9z', 'M15 9V3H3v12h6'],
  alignLeft: ['M4 3v18', 'M8 6.5h11v4H8z', 'M8 13.5h7v4H8z'],
  alignHCenter: ['M12 3v18', 'M5.5 6.5h13v4h-13z', 'M8 13.5h8v4H8z'],
  alignRight: ['M20 3v18', 'M5 6.5h11v4H5z', 'M9 13.5h7v4H9z'],
  alignTop: ['M3 4h18', 'M6.5 8h4v11h-4z', 'M13.5 8h4v7h-4z'],
  alignVCenter: ['M3 12h18', 'M6.5 5.5h4v13h-4z', 'M13.5 8h4v8h-4z'],
  alignBottom: ['M3 20h18', 'M6.5 5h4v11h-4z', 'M13.5 9h4v7h-4z'],
  distributeH: ['M4 3v18', 'M20 3v18', 'M10 7h4v10h-4z'],
  distributeV: ['M3 4h18', 'M3 20h18', 'M7 10h10v4H7z'],
  textLeft: ['M4 6h16', 'M4 10h10', 'M4 14h16', 'M4 18h10'],
  textCenter: ['M4 6h16', 'M7 10h10', 'M4 14h16', 'M7 18h10'],
  textRight: ['M4 6h16', 'M10 10h10', 'M4 14h16', 'M10 18h10'],
  textJustify: ['M4 6h16', 'M4 10h16', 'M4 14h16', 'M4 18h16'],
  vTop: ['M4 4h16', 'M8 8h8v6H8z'],
  vMiddle: ['M4 12h3', 'M17 12h3', 'M8 9h8v6H8z'],
  vBottom: ['M4 20h16', 'M8 10h8v6H8z'],
  italic: ['M19 4h-9', 'M14 20H5', 'M15 4 9 20'],
  caseUpper: ['M3 18 7 6l4 12', 'M4.4 14h5.2', 'M13 18l4-12 4 12', 'M14.4 14h5.2'],
  warning: ['M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', 'M12 9v4', 'M12 17h.01'],
  info: ['M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z', 'M12 16v-4', 'M12 8h.01'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  x: ['M18 6 6 18', 'M6 6l12 12'],
  check: ['M20 6 9 17l-5-5'],
  grip: ['M9 5h.01', 'M9 12h.01', 'M9 19h.01', 'M15 5h.01', 'M15 12h.01', 'M15 19h.01'],
  front: ['M4 14V4h10', 'M8 8h12v12H8z'],
  back: ['M10 20h10V10', 'M4 4h12v12H4z'],
  lock: ['M5 11h14v10H5z', 'M8 11V7a4 4 0 0 1 8 0v4'],
  unlock: ['M5 11h14v10H5z', 'M8 11V7a4 4 0 0 1 7.9-.9'],
  fileNew: ['M14 3H6v18h12V7z', 'M14 3v4h4', 'M12 11v6', 'M9 14h6'],
  portrait: ['M7 3h10v18H7z'],
  landscape: ['M3 7h18v10H3z'],
  swap: ['M7 4v16', 'm3 8 4-4 4 4', 'M17 20V4', 'm13 16 4 4 4-4'],
  cursor: ['m4 4 7 17 2.5-7.5L21 11z'],
  center: ['M12 3v4', 'M12 17v4', 'M3 12h4', 'M17 12h4', 'M8 8h8v8H8z'],
  hand: ['M18 11V6a2 2 0 0 0-4 0v5', 'M14 10V4a2 2 0 0 0-4 0v6', 'M10 10.5V6a2 2 0 0 0-4 0v8', 'M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15'],
}

const paths = computed(() => ICONS[props.name] || ICONS.info)
</script>

<template>
  <svg class="icon" :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    :stroke-width="stroke" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-for="(d, i) in paths" :key="i" :d="d" />
  </svg>
</template>

<style scoped>
.icon { flex: none; display: block; }
</style>
