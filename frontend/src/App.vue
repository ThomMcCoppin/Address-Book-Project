<script setup lang="ts">
import { RouterView } from 'vue-router'
// routerlink
</script>

<template>
  <Suspense>
    <template #fallback>
      <div>Loading...</div>
    </template> 
    <RouterView />
  </Suspense>
</template>

<style scoped>

</style>
