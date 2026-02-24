<script setup>

import {character, endPoint, height, knightMove, maps, result, width} from "../../reactive.js";
import {defaults, knights} from "../../constant.js";

let sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function findRoute() {
  let allRoute = [];

  let finding = (x = 0, y = 0, route = [], knightLeft = knightMove.value) => {
    (knightLeft > 0 ? knights : defaults).forEach(v => {
      let [changeX, changeY] = [x + v[0], y + v[1]];

      if (changeX < 0 || changeY < 0 || changeX > endPoint.value[0] || changeY > endPoint.value[1]) return false;
      else if (changeX === endPoint.value[0] && changeY === endPoint.value[1]) {
        allRoute.push([...route, {x, y}, {x: changeX, y: changeY}]);
        return false;
      } else if (route.length < width.value + height.value && !route.find(v => v.x === changeX && v.y === changeY) && !route.find(v => v.x > changeX && v.y > changeY) && !maps.value[changeY][changeX]) {
        return finding(changeX, changeY, [...route, {x, y}], knightLeft - 1);
      }

      return false;
    });

    return false;
  }

  finding();

  // console.log(allRoute);

  if (allRoute.length) {
    result.value = [...allRoute].sort((a, b) => a.length - b.length)[0];

    console.log(result.value.length);

    for (let i = 0; i < result.value.length; i++) {

      character.value.x = result.value[i].x;
      character.value.y = result.value[i].y;
      await sleep(500);
    }
  } else console.log(-1);
}

findRoute();
</script>

<template>
  <div class="screen">
    <div class="box">
      <div class="items" v-for="h in height" :style="{'gridTemplateColumns': `repeat(${width}, 1fr)`}">
        <div class="item" v-for="w in width">{{ (character.x + 1) === w && (character.y + 1) === h ? character.char : maps[h - 1][w - 1] }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .box {
    padding: 1rem 1.25rem;
    height: 900px;
    overflow: scroll;
  }

  .items {
    display: grid;
  }

  .item {
    width: 40px;
    height: 40px;
    border: 1px solid gray;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>