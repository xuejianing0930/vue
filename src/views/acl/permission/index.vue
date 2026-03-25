<template>
  <div class="dark-page">
    <button class="query-btn" @click="onQuery">查询</button>

    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>


import { reactive } from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  loading: false,
  height: 350,
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: 'Name', sortable: true },
    { field: 'sex', title: 'Sex' },
    { field: 'age', title: 'Age' },
    { field: 'address', title: 'Address', showOverflow: true }
  ],
  data: []
})

const onQuery = () => {
  gridOptions.loading = true

  setTimeout(() => {
    gridOptions.data = [
      { id: 1, name: 'Tom', role: 'Admin', sex: '男', age: 26, address: 'Shanghai' }
    ]
    gridOptions.loading = false
  }, 1500)
}
</script>

<!-- 页面样式（暗黑） -->
<style scoped>
.dark-page {
  background: #1e1e1e;
  /* 整页暗黑 */
  min-height: 100vh;
  padding: 20px;
  color: #fff;
}

.query-btn {
  padding: 6px 14px;
  background: #333;
  color: #fff;
  border: 1px solid #555;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 16px;
}
</style>

<!-- 全局覆盖 VXE 的 loading（透明） -->
<style>
/* 让 vxe loading 完全透明，不会白色闪屏 */
.vxe-grid--loading .vxe-table--loading-wrapper,
.vxe-table--loading .vxe-table--loading-wrapper {
  background-color: transparent !important;
  /* 透明背景 */
  box-shadow: none !important;
}

/* 如果你想保留小圈圈，不需要下面这个；如果你想隐藏loading小圈圈，打开这个 */
/*
.vxe-table--spinner,
.vxe-table--spinner * {
  border-color: transparent !important;
}
*/
</style>
