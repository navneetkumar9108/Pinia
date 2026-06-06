<script setup lang="ts">
import { useCounterStore } from "@/stores/counter";
const store = useCounterStore();
</script>

<template>
  <div>
    <h1>B Component</h1>
    <h2>Count: {{ store.count }}</h2>
    <h2>Count: {{ store.doubleCount }}</h2>
    <button @click="store.increment">Increment</button>
    <!-- using composable in pinia store -->

    <h1>FullName: {{ store.name.firstName }} {{ store.name.lastName }}</h1>
  </div>
</template>

<style lang="scss" scoped></style>
