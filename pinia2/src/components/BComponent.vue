<script setup>
import { useCounterStore } from "@/stores/counter";
const store = useCounterStore();
console.log(store);
</script>

<template>
  <div>
    <h1>B Component</h1>
    <h2>Count: {{ store.count }}</h2>
    <h2>DoubleCount :{{ store.doubleCount }}</h2>
    <!-- <h2>secondCount :{{ store.secondCount }}</h2> -->
  </div>
</template>

<style scoped></style>
