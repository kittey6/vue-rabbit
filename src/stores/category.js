//优化请求，通过pinia集中管理数据，再把数据给组件使用,只需父组件（Layout(index.vue)）调用一次请求,fixed和header使用

import { getCategoryAPI } from '../apis/layout'
import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCategoryStore = defineStore('category', () => {
    const categoryList = ref([])
    getCategoryAPI().then((res) => {
        categoryList.value = res.data.result
    })
    return { categoryList }
})

