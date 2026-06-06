<script setup>
import { useCounterStore } from "@/stores/counter";
import { storeToRefs } from "pinia";
const store = useCounterStore();

// we can not destructure line this
// const { count, doubleCount, increment } = store;

// correct way to destructure
const { count, doubleCount } = storeToRefs(store);
// this action can be destructure normally

const { increment } = store;
// function increment() {
//   store.count++;
// }
</script>

<template>
  <div>
    <h1>A Component</h1>
    <!-- <h2>Count :{{ store.count }}</h2>
    <h2>DoubleCount :{{ store.doubleCount }}</h2>
    <button @click="store.increment">Increase</button> -->
    <!-- <h2>Count :{{ store.count }}</h2>
    <h2>DoubleCount :{{ store.doubleCount }}</h2>
    <button @click="increment">Increase</button> -->

    <h2>Count :{{ count }}</h2>
    <h2>DoubleCount :{{ doubleCount }}</h2>
    <button @click="increment">Increase</button>
  </div>
</template>

<style scoped></style>
