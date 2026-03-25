<template>
  <div>
    我是子组件
    <slot> </slot>
        <slot name="header2"> </slot>
            <slot name="header1"> </slot>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped></style>
