import { useName } from "@/composables/name";
import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCounterStore = defineStore('counter', () => {
    const count = ref(1)
    const name = useName()
    const items = ref(['Java'])
    
    const doubleCount = computed(() => count.value * 2)
    function increment() {
        count.value++
    }
    return {count,doubleCount,name,items,increment}
})