  <template>
    <div>
      <h1>文件切片上传</h1>
      <input type="file" @change="handleFileChange" />
      <button @click="uploadChunks" :disabled="!file">上传</button>
      <div v-if="chunks.length > 0">
        <h2>切片信息</h2>
        <ul>
          <li v-for="(chunk, index) in chunks" :key="index">
            索引: {{ chunk.chunkIndex }}, 大小: {{ chunk.chunkSize }} bytes, 文件名:
            {{ chunk.fileName }}
          </li>
        </ul>
      </div>
    </div>
  </template>

<script>
export default {
  data() {
    return {
      file: null,
      chunks: []
    }
  },
  methods: {
    handleFileChange(event) {
      this.file = event.target.files[0]
    },
    createChunk(file, size = 5 * 1024 * 1024) {
      const chunkList = []
      for (let cur = 0; cur < file.size; cur += size) {
        chunkList.push({
          file: file.slice(cur, Math.min(cur + size, file.size)),
          chunkIndex: cur,
          chunkSize: Math.min(size, file.size - cur),
          fileName: file.name
        })
      }
      return chunkList
    },
    async uploadChunks() {
      if (!this.file) {
        alert('请先选择一个文件')
        return
      }

      // 创建切片
      this.chunks = this.createChunk(this.file)

      // 上传每个切片
      for (const chunk of this.chunks) {
        const formData = new FormData()
        formData.append('file', chunk.file)
        formData.append('chunkIndex', chunk.chunkIndex)
        formData.append('chunkSize', chunk.chunkSize)
        formData.append('fileName', chunk.fileName)

        try {
          const response = await fetch('/upload', {
            method: 'POST',
            body: formData
          })

          if (!response.ok) {
            throw new Error('上传失败')
          }

          const data = await response.json()
          console.log('上传成功:', data)
        } catch (error) {
          console.error('上传失败:', error)
        }
      }

      alert('所有切片上传完成')
    }
  }
}
</script>

<style scoped>
/* 添加一些简单的样式 */
h1,
h2 {
  color: #2c3e50;
}

button {
  margin-top: 10px;
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  margin: 5px 0;
  padding: 5px;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 5px;
}
</style>
