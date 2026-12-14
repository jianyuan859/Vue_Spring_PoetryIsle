<template>
  <div class="toast-host">
    <div v-for="t in ui.toasts" :key="t.id" class="toast-item" :class="'toast-' + t.type">
      {{ t.message }}
    </div>
  </div>
</template>

<script setup>
import { ui } from '../store/ui'
</script>
