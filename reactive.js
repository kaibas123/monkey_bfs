import {computed, ref} from "vue";

export const width = ref(0);
export const height = ref(0);
export const knightMove = ref(0);
export const maps = ref([]);
export const gameState = ref(0);
export const character = ref({});
export const result = ref({});
export const endPoint = computed(() => {
    return [width.value - 1, height.value - 1];
})