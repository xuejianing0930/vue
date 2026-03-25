import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import viteCompression from 'vite-plugin-compression' // gzip 压缩插件
import fs from 'fs'
import path from 'path'
import { visualizer } from 'rollup-plugin-visualizer'
// vite.config.ts
import AutoImport from 'unplugin-auto-import/vite'
import postCssPxToRem from 'postcss-pxtorem'
import eslint from 'vite-plugin-eslint'
const distPath = path.resolve(__dirname, 'dist')

// 构建开始前清理 dist 目录
// 仅在 build 模式下清理 dist
if (process.env.VITE_WEB_ENV === 'production') {
  const fs = require('fs')
  const path = require('path')

  if (fs.existsSync(distPath)) {
    console.log('清理 dist 目录...')
    fs.rmSync(distPath, { recursive: true, force: true })
    console.log('dist 目录清理完成')
  }
}

export default defineConfig(({ mode }) => {
  const isProd = mode === 'production'
  console.log('当前 mode:', mode)

  return {
    plugins: [
      // eslint({
      //   failOnError: isProd,
      //   exclude: ['**/*.html', 'node_modules/**']
      // }),
      // API 自动导入
      AutoImport({
        // 导入 Vue 函数，如：ref, reactive, toRef 等
        imports: ['vue', '@vueuse/core', 'pinia', 'vue-router', 'vue-i18n'],

        eslintrc: {
          enabled: true,
          filepath: './.eslintrc-auto-import.json',
          globalsPropValue: true
        },
        vueTemplate: true,
        // 导入函数类型声明文件路径 (false:关闭自动生成)
        dts: false
        // dts: "src/types/auto-imports.d.ts",
      }),

      vue(),
      // visualizer({
      //   open: true, // 构建后自动打开浏览器
      //   gzipSize: true,
      //   brotliSize: true,
      //   filename: 'dist/report.html' // 打包分析报告输出位置
      // }),
      !isProd && vueDevTools(),
      isProd && viteCompression()
    ].filter(Boolean),

    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/styles/variables.scss" as *;`
        }
      },
      postcss: {
        plugins: [
          postCssPxToRem({
            rootValue: 192, // 1rem = 192px，基于设计稿宽度来设
            propList: ['*'], // 所有属性都转换 px -> rem
            minPixelValue: 2, // 小于或等于 2px 的不转换
            mediaQuery: false, // 不处理 media query 里的 px
            exclude: /node_modules/, // 排除 node_modules 的样式
            replace: true // 替换掉原来的 px，不保留
          })
        ]
      }
    },
    build: {
      sourcemap: !isProd,
      target: 'es2015',
      minify: 'esbuild',
      chunkSizeWarningLimit: 200,
      assetsDir: 'images', // 将静态资源输出到 images 目录
      outDir: 'dist', // 指定输出目录

      // 重点是 drop 选项：
      esbuild: {
        drop: ['console', 'debugger'] // 去掉所有 console 和 debugger
      },
      rollupOptions: {
        output: {
          path: path.resolve(__dirname, 'dist'), // 这个其实 Rollup 里不用写，Vite 默认dist就是输出目录
          entryFileNames: 'js/[name].[hash].js',
          chunkFileNames: 'js/[name].[hash].js',
          // assetFileNames: 'assets/[name].[hash].[ext]',
          assetFileNames: (assetInfo) => {
            const name = assetInfo.name || ''
            if (/\.(png|jpe?g|gif|svg)$/i.test(name)) return 'img/[name].[hash].[ext]'
            if (/\.(mp3|mp4|webm|ogg|aac)$/i.test(name)) return 'media/[name].[hash].[ext]'
            if (/\.(woff2?|ttf|eot|otf)$/i.test(name)) return 'fonts/[name].[hash].[ext]'
            return 'assets/[name].[hash].[ext]'
          },
          // 策略化手动分割
          manualChunks: (id) => {
            // Node modules 处理
            if (id.includes('node_modules')) {
              // 大型库单独分割
              if (id.includes('echarts')) {
                return 'echarts'
              }
              if (id.includes('monaco-editor')) {
                return 'monaco-editor'
              }
              if (id.includes('element-plus')) {
                return 'element-plus'
              }

              // 框架核心
              if (id.includes('vue') || id.includes('@vue')) {
                return 'vue-vendor'
              }

              // 路由相关
              if (id.includes('vue-router') || id.includes('pinia')) {
                return 'router-vendor'
              }

              // 工具库
              if (id.includes('lodash') || id.includes('dayjs') || id.includes('axios')) {
                return 'utils-vendor'
              }

              // 其他依赖
              return 'vendor'
            }

            // 业务模块分割
            if (id.includes('/src/views/')) {
              // 按路由模块分割
              const routeMatch = id.match(/\/src\/views\/([^\/]+)/)
              if (routeMatch) {
                return `route-${routeMatch[1]}`
              }
            }

            if (id.includes('/src/components/')) {
              // 组件库分割
              return 'components'
            }

            if (id.includes('/src/utils/')) {
              // 工具函数分割
              return 'utils'
            }
          }
        }
      }
    },

    server: {
      port: 3000,
      open: true,
      proxy: {
        '/api': {
          target: 'https://apis.tianapi.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    }

    // 取消了 transformIndexHtml 插件，生产环境不再插入 CDN 资源
  }
})
