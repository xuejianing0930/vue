<template>
  <div class="layout_container">
    <div class="layout_left" :class="{ fold: LayOutSettingStore.fold ? true : false }">
      <leftComponent></leftComponent>
    </div>
    <div class="layout_right" :class="{ fold: LayOutSettingStore.fold ? true : false }">
      <div class="layout_right_top" :class="{ fold: LayOutSettingStore.fold ? true : false }">
        <Tabbar></Tabbar>
      </div>
      <div class="layout_right_cont" :class="{ fold: LayOutSettingStore.fold ? true : false }">
        <div>
          <!-- 路由组件出口的位置 -->
          <router-view v-slot="{ Component }">
            <transition name="fade">
              <!-- 渲染layout一级路由的子路由 -->
              <component :is="Component" v-if="flag" />

            </transition>
          </router-view>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">


import leftComponent from "./components/leftComponent.vue";
import Tabbar from "./components/Tabbar.vue";
import useLayOutSettingStore from "@/store/modules/setting";
import { watch, ref, nextTick } from "vue";

//获取layout配置相关的仓库
let LayOutSettingStore = useLayOutSettingStore();

//控制当前组件是否销毁重建
let flag = ref(true);

//监听仓库内部数据是否发生变化,如果发生变化，说明用户点击过刷新按钮
watch(
  () => LayOutSettingStore.refresh,
  () => {
    //点击刷新按钮:路由组件销毁
    flag.value = false;
    nextTick(() => {
      flag.value = true;
    });
  }
);
</script>

<style scoped lang="scss">
.layout_container {
  width: 100%;
  height: 100vh;
  display: flex;
}

.layout_left {
  width: $layout-left-width;
  height: 100vh;
  background: rgb(198, 210, 198);
  transition: all 0.3s;

  &.fold {
    width: $layout-left-min-width;
  }
}

.layout_right {
  width: calc(100vw - #{$layout-left-width});
  height: 100%;
  display: flex;
  flex-direction: column;
  left: $layout-left-width;
  transition: width 0.3s ease; // 添加过渡效果

  &.fold {
    width: calc(100vw - #{$layout-left-min-width});
    left: $layout-left-min-width;
  }

  .layout_right_top {
    height: 50px;
    width: calc(100vw - #{$layout-left-width});
    transition: width 0.3s ease; // 添加过渡效果

    &.fold {
      width: calc(100vw - #{$layout-left-min-width});
      left: $layout-left-min-width;
    }
  }

  .layout_right_cont {
    padding: 30px;
    width: calc(100vw - #{$layout-left-width});
    height: calc(100vh - 80px);
    transition: width 0.3s ease; // 添加过渡效果

    &.fold {
      width: calc(100vw - #{$layout-left-min-width});
      left: $layout-left-min-width;
    }

    div {
      width: 100%;
      height: 100%;
      background: rgb(153, 131, 131);
    }
  }
}

.fade-enter-from {
  opacity: 0;
  transform: scale(0);
}

.fade-enter-active {
  transition: all 0.3s;
}

.fade-enter-to {
  opacity: 1;
  transform: scale(1);
}
</style>
