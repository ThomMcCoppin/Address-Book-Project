<script setup lang="ts">
import TheWelcome from '../components/TheWelcome.vue'

const res = await fetch('http://localhost:3000/api/hello');
const data = await res.json();
console.log(data);
</script>

<template>
  <main>
    <TheWelcome />
  </main>
</template>
