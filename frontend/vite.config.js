import {fileURLToPath, URL} from 'node:url'

import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
//按需引入插件
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import {AntDesignVueResolver} from 'unplugin-vue-components/resolvers'


// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),

        // 自动导入 Antd Vue 的 API（如 message）
        AutoImport({
            resolvers: [AntDesignVueResolver()],
            // 只导入需要的API，减少体积
            imports: ['vue', {'ant-design-vue': ['message']}]
        }),

        // 自动导入 Antd Vue 组件（按需）
        Components({
            resolvers: [
                // 按需解析 Antd Vue 组件，自动引入样式
                AntDesignVueResolver({
                    importStyle: 'less', // 用less样式（可选，也可写'css'）
                    resolveIcons: true // 解析图标（如果用到）
                })
            ]
        })
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        },
    },
})
