<script setup lang="ts">
import { computed } from 'vue'
import { useNow } from '@vueuse/core'

const props = defineProps<{ priceCents: number }>()

const now = useNow({ interval: 60_000 })
const formatted = computed(() => {
  void now.value
  return (props.priceCents / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })
})
</script>

<template>
  <span class="font-semibold text-juice-700">{{ formatted }}</span>
</template>
