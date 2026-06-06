import { faker } from "@faker-js/faker"
import { onMounted, onUnmounted,ref } from "vue"

export function useName() {
    // sate encapsulated and managed by the composable
    const firstName = ref()
    const lastName = ref()
    
    //a composable can update its managed state over time
    function updateName() {
        firstName.value=faker.person.firstName()
        lastName.value=faker.person.lastName()
    }

    // a composable can also hook into owner component'scopedSlots
    // lifecycle to setup and teardown side effects.
    onMounted(() => window.addEventListener('mousemove', updateName))
    onUnmounted(() => window.removeEventListener('mousemove', updateName))
    
    // expose managed state as return value
    return {firstName,lastName}
}