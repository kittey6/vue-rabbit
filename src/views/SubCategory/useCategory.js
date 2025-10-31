import { useRoute } from 'vue-router';
import { getCategoryFilterAPI } from '../../apis/category'
import { ref } from 'vue';
import { onBeforeRouteUpdate } from 'vue-router';
export function useCategory() {

    const categoryData = ref({})
    const route = useRoute()
    // 优化前
    const getCategory = async (id = route.params.id) => {
        const res = await getCategoryFilterAPI(id)
        categoryData.value = res.data.result
    }
    onBeforeRouteUpdate((to) => {
        getCategory(to.params.id)
    })
    return { categoryData }
}