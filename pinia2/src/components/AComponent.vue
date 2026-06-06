<script setup>
import { useCounterStore } from "@/stores/counter";
const store = useCounterStore();

// store.count = 10;
// store.secondCount = 20;  it wont have reactivity because there is no secondCount in store

// Mutating state passing object
// store.$patch({
//   count: 50,
//   name: "raj",
// });

// store.$patch({
//   count: store.count + 10,
//   name: "raj",
// });

// Mutating state passing function
// store.$patch((state) => {
//   state.items.push("vue3");
//   state.count = 30;
// });

// replace state
// it is equivalent store.$patch({count:50})
store.$state = {
  count: 50,
};
</script>

<template>
  <div>
    <h1>A Component</h1>
    <h2>Count :{{ store.count }}</h2>
    <h2>DoubleCount :{{ store.doubleCount }}</h2>
    <!-- <h2>secondCount :{{ store.secondCount }}</h2> -->
    <button @click="store.increment">Increase</button>

    <h2>Name: {{ store.name }}</h2>
    <h2>Items: {{ store.items }}</h2>
  </div>
</template>

<style scoped></style>
