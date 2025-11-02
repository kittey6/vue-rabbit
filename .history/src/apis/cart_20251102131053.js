import httpInstance from '../utils/http'
//购物车相关的接口
//加入购物车
export const insertCartAPI = ({ skuId, count }) => {
  return httpInstance({
    url: '/member/cart',
    method: 'POST',
    data: {
      skuId,
      count
    }
  })
}

export const findNewCartListAPI = () => {
  return httpInstance({
    url: '/member/cart'
  })
}