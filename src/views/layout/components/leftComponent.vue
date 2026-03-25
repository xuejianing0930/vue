<template>
  <div class="logo">
    <el-icon>
      <Platform />
    </el-icon>
    <div v-if="!LayOutSettingStore.fold ? true : false">后台系统</div>
  </div>

  <div class="left_cont">
    <el-scrollbar>
      <el-menu :collapse="LayOutSettingStore.fold ? true : false" :default-active="$route.path"
        active-text-color="#ffd04b" background-color="#545c64" text-color="#fff">
        <!--根据路由动态生成菜单-->
        <Menu :menuList="routerss"></Menu>
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import useLayOutSettingStore from '@/store/modules/setting'
import Menu from './menu/index.vue'
import { routerss } from '@/router/routes'
import { useRouter } from 'vue-router'

let LayOutSettingStore = useLayOutSettingStore()
</script>

<style scoped lang="scss">
.left_cont {
  height: calc(100vh - 30px);
  background: rgb(54, 8, 8);

  .el-menu {
    border-right: none;
  }
}

.logo {
  color: #fff;
  height: 50px;
  font-size: 20px;
  font-weight: 700;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgb(0, 17, 33);
}

:deep(.el-menu-item):hover {
  background: rgb(113, 161, 221);
}

:deep(.el-sub-menu__title):hover {
  background: rgb(113, 161, 221);
}
</style>
