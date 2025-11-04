import { createRouter, createWebHashHistory, } from "vue-router";
import { useUserStore } from '../stores/user'

const router = createRouter({
    history: createWebHashHistory(import.meta.url),
    routes: [
        {
            path: '/',
            redirect: '/layout'
        },
        {
            path: '/layout',
            component: () => import('../views/Layout/index.vue'),
            redirect: '/home',
            children: [
                {
                    path: '/home',
                    component: () => import('../views/Home/index.vue')
                },
                {
                    path: '/category/:id',
                    component: () => import('../views/Category/index.vue')
                },
                {
                    path: '/category/sub/:id',
                    component: () => import('../views/SubCategory/index.vue')
                },
                {
                    path: '/detail/:id',
                    component: () => import('../views/Detail/index.vue')
                },
                {
                    path: '/cartlist',
                    component: () => import('@/views/CartList/index.vue')
                },
                {
                    path: '/checkout',
                    component: () => import('@/views/Checkout/index.vue')
                },
                {
                    path: '/pay',
                    component: () => import('@/views/Pay/index.vue')
                },
                {
                    path: '/paycallback',
                    component: ()=> import('@/views/Pay/PayBack.vue')
                },
                {
                    path: '/member',
                    component: ()=> import('@/views/Member/index.vue'),
                    redirect: '/member/user',
                    children:[
                        {
                            path:'user',
                            component: ()=> import('@/views/Member/components/userInfo.vue')
                        },
                        {
                            path: 'order',
                            component: ()=> import('@/views/Member/components/userOrder.vue')
                        }
                    ]
                }
            ]
        },
        {
            path: '/login',
            component: () => import('../views/Login/index.vue')
        }
    ],
    // 路由滚动行为定制
    scrollBehavior() {
        return { top: 0 }
    },
})
// // 前置路由守卫
// router.beforeEach((to, from, next) => {
//   // 登录页面无需验证，直接放行
//   if (to.path === '/login') {
//     return next()
//   }
//   // 在路由守卫内部获取 store
//   const userStore = useUserStore()
//   // 判断是否登录
//   const token = userStore.userInfo?.token
//   if (!token) {
//     next('/login')
//   } else {
//     next()
//   }
// })
export default router