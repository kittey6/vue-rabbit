import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useUserStore } from './user'
import { insertCartAPI, findNewCartListAPI } from '@/apis/cart'
const userStore = useUserStore()
const isLogin = computed(() => userStore.userInfo.token)
export const useCartStore = defineStore('cart', () => {
    // 1.定义state cartList
    const cartList = ref([])
    //2.定义action addCart
    const addCart = async (goods) => {
        const { skuId, count } = goods
        if (isLogin) {
            //登录之后的加入购物车逻辑
           await insertCartAPI({ skuId, count })
           const res = await findNewCartListAPI()
           console.log("新",res.data.result);
           console.log("旧",cartList.value);
           cartList.value = res.data.result
           console.log("拼接",cartList.value);
           
        } else {
            //添加购物车操作
            //已添加过 count + 1    
            //通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
            const item = cartList.value.find((item) => goods.skuId === item.skuId)
            if (item) {
                //找到了
                item.count = item.count + goods.count
            } else {
                //没找到  直接push
                cartList.value.push(goods)
            }
        }
    }
    //删除购物车
    const delCart = (skuId) => {
        //找到删除项的下标值
        const idx = cartList.value.findIndex((item) => skuId === item.skuId)
        cartList.value.splice(idx, 1)
    }

    //单选功能
    const singleCheck = (skuId, selected) => {
        const item = cartList.value.find((item) => item.skuId === skuId)
        item.selected = selected
    }

    //全选功能
    const allCheck = (selected) => {
        //把cartlist中的每一项的selected都设置为当前全选状态框的状态
        cartList.value.forEach((item) => item.selected = selected)
    }

    //计算属性
    //1.总的数量
    const allCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0))
    //2.总价
    const allPrice = computed(() => cartList.value.reduce((a, c) => a + c.count * c.price, 0))
    //3.已选择数量
    const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))
    //4.已选择商品价格 合计
    const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count * c.price, 0))
    //是否全选
    const isAll = computed(() => cartList.value.every((item) => item.selected))

    return {
        cartList,
        allCount,
        allPrice,
        isAll,
        selectedCount,
        selectedPrice,
        addCart,
        delCart,
        singleCheck,
        allCheck
    }
}, {
    persist: true,
})