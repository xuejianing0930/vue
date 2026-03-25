module.exports = {
  root: true,
  parser: 'vue-eslint-parser', // 用 Vue 专用解析器，支持 .vue 文件和 TS
  parserOptions: {
    parser: '@typescript-eslint/parser', // 用 TS 解析器解析 <script lang="ts">
    ecmaVersion: 2021,
    sourceType: 'module'
  },
  plugins: ['@typescript-eslint', 'vue'],
  extends: ['plugin:vue/vue3-recommended', 'standard', 'plugin:@typescript-eslint/recommended'],
  rules: {
    // 自定义规则写这里
  }
}
