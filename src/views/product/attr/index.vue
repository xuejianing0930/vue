<template>
  <div>
    <!-- 表格展示 -->
    <el-table :data="tableRows" border style="width: 100%">
      <el-table-column
        v-for="(header, index) in sheetData[0]"
        :key="index"
        :label="header"
        :prop="`col${index}`"
      />
    </el-table>

    <!-- 导出按钮 -->
    <el-button type="primary" style="margin-top: 20px" @click="exportExcel"> 导出 Excel </el-button>
  </div>
</template>

<script setup>
let str = '123456789'

function name(params) {
  let arr = params.split('')
  let a = arr.length - 1
  let time = setInterval(() => {
    if (a >= 0) {
      console.log(arr[a])
      a--
    } else {
      clearInterval(time)
    }
  }, 1000)
}
console.log(name(str))
 
import { ref, computed } from 'vue'
import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'

// ------------------- 数据 -------------------
const sheetData = ref([
  [
    '资产名称',
    '组合名称',
    '托管市场',
    '交易市场',
    '类型',
    '币种',
    '风险',
    '策略',
    '备注', // 新增备注列，计入前9列合并
    '数据1',
    '数据2'
  ],
  ['股票A', '组合1', '托管1', '交易1', '类型1', '币种1', '风险1', '策略1', '备注1', 100, 200],
  ['股票A', '组合1', '托管1', '交易1', '类型1', '币种1', '风险1', '策略1', '备注1', 110, 210],
  ['股票A', '组合1', '托管1', '交易1', '类型1', '币种1', '风险1', '策略1', '备注2', 100, 200], // 备注不同，不合并
  ['股票B', '组合3', '托管2', '交易2', '类型2', '币种2', '风险2', '策略2', '备注3', 120, 220],
  ['股票B', '组合3', '托管2', '交易2', '类型2', '币种2', '风险2', '策略2', '备注3', 130, 230]
])

// ------------------- 用于 Element 表格展示的数据 -------------------
const tableRows = computed(() =>
  sheetData.value
    .slice(1)
    .map((row) => Object.fromEntries(row.map((val, idx) => [`col${idx}`, val])))
)

// ------------------- 导出 Excel -------------------
const exportExcel = () => {
  const aoa = sheetData.value
  const merges = []
  const keyCols = 9 // 前9列完全相同才合并（含备注）

  // 判断前 keyCols 列是否完全相同（忽略大小写和空格）
  const sameKeyCols = (row1, row2) => {
    for (let c = 0; c < keyCols; c++) {
      const val1 = row1[c] != null ? String(row1[c]).trim().toUpperCase() : ''
      const val2 = row2[c] != null ? String(row2[c]).trim().toUpperCase() : ''
      if (val1 !== val2) return false
    }
    return true
  }

  // ------------------- 纵向合并前9列 -------------------
  let startRow = 1 // 数据行从第1行开始（0行是表头）
  for (let rowIndex = 2; rowIndex <= aoa.length - 1; rowIndex++) {
    const currRow = aoa[rowIndex]
    const prevRow = aoa[rowIndex - 1]
    const isSame = sameKeyCols(currRow, prevRow)

    // 如果当前行与前一行不同，则将前一段相同的行进行合并
    if (!isSame) {
      if (rowIndex - startRow > 1) {
        for (let col = 0; col < keyCols; col++) {
          merges.push({
            s: { r: startRow, c: col },
            e: { r: rowIndex - 1, c: col }
          })
        }
      }
      startRow = rowIndex
    }

    // 处理最后一行
    if (rowIndex === aoa.length - 1 && isSame) {
      for (let col = 0; col < keyCols; col++) {
        merges.push({
          s: { r: startRow, c: col },
          e: { r: rowIndex, c: col }
        })
      }
    }
  }

  console.log(merges)

  // ------------------- 生成 Excel -------------------
  const ws = XLSX.utils.aoa_to_sheet(aoa)
  ws['!merges'] = merges

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')

  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' })
  saveAs(new Blob([wbout], { type: 'application/octet-stream' }), '前9列合并.xlsx')
}
</script>
