<template>
  <el-form label-width="110px" style="width: 420px; margin: 40px">

    <!-- 数量 -->
    <el-form-item label="数量">
      <el-input v-model="formData.tradeQuantity" placeholder="0.01 ~ 999,999,999,999" @input="onQtyInput"
        @blur="formatQty" />
    </el-form-item>

    <!-- 单价 -->
    <el-form-item label="单价">
      <el-input v-model="formData.tradePrice" placeholder="0.0001 ~ 1,000,000,000" :disabled="!canCalc"
        @input="onPriceInput" @blur="formatPrice" />
    </el-form-item>

    <!-- 金额 --  >
    <el-form-item label="金额">qq
      <el-input v-model="formData.tradeAmount" placeholder="可反算单价" :disabled="!canCalc" @input="onAmtInput"
        @blur="formatAmt" />
    </el-form-item>4
k
    <-- 应计利息 -->
    <el-form-item label="应计利息">
      <el-input v-model="formData.accruedInterest" placeholder="可输入任意大数字" @input="onInterestInput"
        @blur="formatInterest" />l
    </el-form-item>

    <el-form-item>
      <el-button type="primary" :disabled="!canSubmit" @click="submit">
        提交
      </el-button>
    </el-form-item>

  </el-form>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'

/* ================= 表单数据 ================= */
const formData = reactive({
  tradeQuantity: '',
  tradePrice: '',
  tradeAmount: '',
  accruedInterest: '' // ⚠️ 字符串，不转 Number
})

/* ================= 规则 ================= */
const MIN_QTY = 0.01
const MAX_QTY = 999_999_999_999
const MIN_PRICE = 0.0001
const MAX_PRICE = 1_000_000_000
const MIN_AMT = 0.01
const MAX_AMT = 999_999_999_999.99

/* ================= 工具 ================= */
const toNum = (v: string) => Number(v.replace(/,/g, ''))
const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v))
const fmt = (v: number, d: number) =>
  v.toLocaleString('en-US', {
    minimumFractionDigits: d,
    maximumFractionDigits: d
  })

/* ================= 数字输入控制 ================= */
function onlyNumber(val: string, decimal: number) {
  if (!val) return ''
  val = val.replace(/[^\d.]/g, '')
  const arr = val.split('.')
  if (arr.length > 2) val = arr[0] + '.' + arr.slice(1).join('')
  if (val.includes('.')) {
    const [i, d] = val.split('.')
    val = i + '.' + d.slice(0, decimal)
  }
  return val
}

/* ================= 是否可计算 ================= */
const canCalc = computed(() => {
  const q = toNum(formData.tradeQuantity)
  return !Number.isNaN(q) && q > 0
})

const canSubmit = computed(() => {
  return canCalc.value && toNum(formData.tradeAmount) >= MIN_AMT
})

/* ================= 输入处理 ================= */
function onQtyInput(v: string) {
  formData.tradeQuantity = onlyNumber(v, 2)
  calcAmtByPrice()
}

function onPriceInput(v: string) {
  formData.tradePrice = onlyNumber(v, 4)
  calcAmtByPrice()
}

function onAmtInput(v: string) {
  formData.tradeAmount = onlyNumber(v, 2)
  calcPriceByAmt()
}

/* === 应计利息：只限制字符，不做数值计算 === */
function onInterestInput(v: string) {
  // 允许数字、小数点、逗号
  formData.accruedInterest = v.replace(/[^\d.,]/g, '')
}

/* ================= 联动计算 ================= */
function calcAmtByPrice() {
  const q = toNum(formData.tradeQuantity)
  const p = toNum(formData.tradePrice)
  if (!q || !p) return
  const amt = clamp(q * p, MIN_AMT, MAX_AMT)
  formData.tradeAmount = fmt(Math.round(amt * 100) / 100, 2)
}

function calcPriceByAmt() {
  const q = toNum(formData.tradeQuantity)
  const a = toNum(formData.tradeAmount)
  if (!q || !a) return
  const price = clamp(a / q, MIN_PRICE, MAX_PRICE)
  formData.tradePrice = fmt(Math.round(price * 10000) / 10000, 4)
}

/* ================= 失焦格式化 ================= */
function formatQty() {
  const n = toNum(formData.tradeQuantity)
  if (n) formData.tradeQuantity = fmt(clamp(n, MIN_QTY, MAX_QTY), 2)
}

function formatPrice() {
  const n = toNum(formData.tradePrice)
  if (n) formData.tradePrice = fmt(clamp(n, MIN_PRICE, MAX_PRICE), 4)
}

function formatAmt() {
  const n = toNum(formData.tradeAmount)
  if (n) formData.tradeAmount = fmt(clamp(n, MIN_AMT, MAX_AMT), 2)
}

/* === 应计利息：字符串级格式化（不转 Number） === */
function formatInterest() {
  let val = formData.accruedInterest
  if (!val) return

  // 去掉逗号
  val = val.replace(/,/g, '')

  if (val.includes('.')) {
    const [i, d] = val.split('.')
    formData.accruedInterest =
      i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') +
      '.' +
      d.slice(0, 2).padEnd(2, '0')
  } else {
    formData.accruedInterest =
      val.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.00'
  }
}

/* ================= 提交 ================= */
function submit() {
  console.log('提交数据:', {
    quantity: toNum(formData.tradeQuantity),
    price: toNum(formData.tradePrice),
    amount: toNum(formData.tradeAmount),
    interest2: toNum(formData.accruedInterest),

  })
}
</script>
