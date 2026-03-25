<template>
  <div>
    <p>a: {{ reactiveNewObj.a }}</p>
    <p>b: {{ reactiveNewObj.b }}</p>
    <p>c: {{ reactiveNewObj.c }}</p>
    <p>d: {{ reactiveNewObj.d }}</p>
    <p>e.f: {{ reactiveNewObj.e.f }}</p>
    <p>e.g: {{ reactiveNewObj.e.g }}</p>
    <p>e.h: {{ reactiveNewObj.e.h }}</p>
  </div>
</template>

<script>
import { reactive } from 'vue'

export default {
  setup() {
    // 假设这是你的对象
    let obj = reactive({
      a: 'hello',
      b: undefined,
      c: null,
      d: 123,
      e: {
        f: undefined,
        g: null,
        h: 'world'
      }
    })

    // 一个函数，用于创建一个新的对象，将 undefined 和 null 替换为空字符串
    function replaceUndefinedAndNull(obj) {
      if (typeof obj !== 'object' || obj === null) {
        return obj
      }

      let newObj = Array.isArray(obj) ? [] : {}

      for (let key in obj) {
        if (obj[key] === undefined || obj[key] === null) {
          newObj[key] = ''
        } else if (typeof obj[key] === 'object') {
          newObj[key] = replaceUndefinedAndNull(obj[key]) // 递归处理嵌套对象
        } else {
          newObj[key] = obj[key]
        }
      }

      return newObj
    }

    // 创建一个新的对象
    let reactiveNewObj = reactive(replaceUndefinedAndNull(obj))
    console.log(reactiveNewObj)

    return {
      reactiveNewObj
    }
  }
}
</script>
