<!-- Parent.vue -->
<template>
  <div class="parent">
    <h2>父组件</h2>
    <input type="text" v-model="a">
    <hr>
    <Child v-model="a" />
  </div>
</template>
<script setup>
import Child from './chindern.vue'
import { ref } from 'vue'
let a = ref(0)
</script>