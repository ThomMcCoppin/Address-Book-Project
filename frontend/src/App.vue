<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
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
