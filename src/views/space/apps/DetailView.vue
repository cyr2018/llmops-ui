<script lang="ts" setup>
import { post } from '@/utils/request'
async function handleClick() {
  const res = await post('/app/f96d5c7c-4d21-4b97-875d-195c4ce67a7b/debug', { body: { query: '你是谁' } })
  console.log('Button clicked', res)
}
</script>
<template>
  <a-button type="primary" @click="handleClick">点击</a-button>
</template>
