<script setup lang="ts">
interface Props {
  name: string
}
const props = defineProps<Props>()
</script>

<template>
  <p>Hello {{ props.name }}</p>
</template>
