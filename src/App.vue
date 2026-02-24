<script setup>
  import {gameState} from "../reactive.js";
  import Setting from "@/components/setting.vue";
  import Game from "@/components/game.vue";
</script>

<template>
  <Setting v-if="!gameState" />
  <Game v-else />
</template>

<style scoped>

</style>