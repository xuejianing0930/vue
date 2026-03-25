lo<template>
  <div>
    <input placeholder="金额" v-model="valueinput" @input="changeValue" type="text" />
  </div>
</template>

<script setup>
import { ref } from "vue"

const deo = (fun, deal) => {
  let time = null
  return function () {
    if (time !== null) {
      clearTimeout(time)
    }
    time = setTimeout(() => {
      fun()
    }, deal);
  }
}
const valueinput = ref('')
const changeValue = deo(
  function () {
    console.log(valueinput.value);
  }, 1000
)


</script>