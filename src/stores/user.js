// 管理用户数据相关

import { defineStore } from "pinia";
import { ref } from "vue";
import { loginAPI } from '../apis/user'
import { mergeCartAPI } from '@/apis/cart'

export const useUserStore = defineStore('user', () => {
    //1.定义管理用户数据的state
    const userInfo = ref({})
    //2.定义获取接口数据的action函数
    const getUserInfo = async ({ account, password }) => {
        const res = await loginAPI({ account, password })
        userInfo.value = res.data.result
        //合并购物车的操作
        const { useCartStore } = await import('./cartStore')
        const cartStore = useCartStore()
        await mergeCartAPI(cartStore.cartList.map((itme) => {
            return {
                skuId: itme.skuId,
                selected: itme.selected,
                count: itme.count
            }
        }))
        cartStore.updateNewList()
    }

    //定义退出登录
    const clearUserInfo = async () => {
        userInfo.value = {}
        // ✅ 动态导入 cartStore（不会造成循环依赖）
        const { useCartStore } = await import('./cartStore')
        const cartStore = useCartStore()
        cartStore.clearCart()
    }
    //3.以对象的格式把state和action return
    return { userInfo, getUserInfo, clearUserInfo }
}, {
    persist: true,
})