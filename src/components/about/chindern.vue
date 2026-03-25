<!-- Child.vue -->
<template>
  <div class="child">
    <h3>子组件</h3>
    <input type="text" :value="props.modelValue" @input="emit('update:modelValue', $event.target.value)">
  </div>
</template>

<script setup>
// 使用 defineProps 接收父组件传递的数据
let props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])
console.log(props, 'props');


</script>