<script setup>

import {character, endPoint, gameState, height, knightMove, maps, width} from "../../reactive.js";
import {charInfo} from "../../constant.js";

  function start() {
    if (knightMove.value < 0 || knightMove.value > 30) return alert("Knight Move must between 0 ~ 30.");
    if (width.value < 1 || width.value > 200) return alert("Width must between 1 ~ 200.");
    if (height.value < 1 || height.value > 200) return alert("Height must between 1 ~ 200.");

    maps.value = [];

    for (let i = 0; i < height.value; i++) {
      let arr = [];

      for (let j = 0; j < width.value; j++) {
        arr.push((!i && !j) || (i === endPoint.value[1] && j === endPoint.value[0]) ? 0 : Number(!~~(Math.random() * 3.5)));
      }

      maps.value.push(arr);
    }

    character.value = JSON.parse(JSON.stringify(charInfo));

    gameState.value = 1;
  }
</script>

<template>
  <div class="screen">
    <div class="box">
      <div class="inputs">
        <div class="form-floating">
          <input type="number" id="knightMove" v-model="knightMove" class="form-control" min="0" max="30" placeholder="1">
          <label for="knightMove">Set Knight Move</label>
        </div>

        <div class="form-floating">
          <input type="number" id="width" v-model="width" class="form-control" min="1" max="200" placeholder="1">
          <label for="width">Set Width</label>
        </div>

        <div class="form-floating">
          <input type="number" id="height" v-model="height" class="form-control" min="1" max="200" placeholder="1">
          <label for="height">Set Height</label>
        </div>

        <button @click="start()" class="btn btn-primary">Start</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .inputs {
    width: 400px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>