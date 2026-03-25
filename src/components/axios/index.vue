<template>
  <div class="container">
    <header class="header">
      <h1>地理文化搜索展示</h1>
      <p>输入关键词搜索相关地理文化内容，获取详细介绍。</p>
    </header>

    <div class="search-area">
      <input v-model="searchWord" @keyup.enter="doSearch" placeholder="请输入搜索词" class="search-input" />
      <button @click="doSearch" class="search-btn">搜索</button>
    </div>

    <div v-if="loading" class="loading">加载中...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="result" class="result">
      <h2>{{ result.name }}</h2>
      <p><strong>省份：</strong>{{ result.province }}</p>
      <p><strong>城市：</strong>{{ result.city }}</p>
      <div class="content" v-html="result.content"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { getUserList } from "@/api/axios";

const searchWord = ref("外滩");
const loading = ref(false);
const error = ref("");
const result = ref<null | {
  name: string;
  city: string;
  province: string;
  content: string;
}>(null);
interface PlaceResult {
  code: number;
  msg: string;
  result: {
    list: {
      name: string;
      city: string;
      province: string;
      content: string;
    }[];
  };
}

async function doSearch() {
  if (!searchWord.value.trim()) {
    error.value = "请输入搜索词";
    result.value = null;
    return;
  }
  loading.value = true;
  error.value = "";
  result.value = null;
  try {
    const res: PlaceResult = (await getUserList({
      key: "5af8253c9d54662c1fd3ecc719d0825c",
      word: searchWord.value.trim(),
    })) as any;
    loading.value = false;

    if (res?.code === 200 && res.result?.list?.length > 0) {
      result.value = res.result.list[0];
    } else {
      error.value = res.msg || "未找到结果";
    }
  } catch (e: any) {
    loading.value = false;
    // Axios错误结构：e.response.data.msg
    error.value =
      e?.response?.data?.msg || e?.message || "请求失败，请稍后重试";
  }
}
</script>
<style scoped>
/* ========= 纯 px 布局，与 amfe-flexible 无关 ========= */
.container {
  width: 680px;
  /* 固定宽度 */
  max-width: 100%;
  /* 超小屏允许横向自适应 */
  margin: 40px auto;
  padding: 0 20px;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  color: #333;
  line-height: 1.6;
  box-sizing: border-box;
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  font-size: 36px;
  /* 固定字号 */
  color: #2c5aa0;
  margin: 0 0 10px;
}

.header p {
  font-size: 16px;
  color: #666;
}

.search-area {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.search-input {
  flex: 1 1 auto;
  height: 40px;
  padding: 0 12px;
  font-size: 16px;
  border: 1px solid #c0c4cc;
  border-radius: 6px;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.search-input:focus {
  border-color: #409eff;
  outline: none;
}

.search-btn {
  flex: 0 0 auto;
  height: 40px;
  padding: 0 24px;
  font-size: 16px;
  border: none;
  background: #409eff;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.search-btn:hover {
  background: #66b1ff;
}

.loading,
.error {
  margin-top: 20px;
  font-weight: 500;
  text-align: center;
}

.loading {
  color: #409eff;
}

.error {
  color: #f56c6c;
}

.result {
  margin-top: 30px;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.result h2 {
  margin: 0 0 12px;
  font-size: 24px;
  color: #303133;
  text-align: center;
}

.result p {
  margin: 4px 0;
  color: #606266;
  text-align: center;
}

.result .content {
  margin-top: 15px;
  font-size: 15px;
  color: #4a4a4a;
  word-break: break-word;
}

/* 小屏简单适配：宽度允许压缩，元素垂直排布 */
@media (max-width: 600px) {
  .container {
    width: 100%;
    margin: 20px auto;
    padding: 0 15px;
  }

  .search-area {
    flex-direction: column;
  }

  .search-btn {
    width: 100%;
  }
}
</style>