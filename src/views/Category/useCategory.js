
import { useRoute } from 'vue-router';
import { getCategoryAPI } from '../../apis/category'
import { onMounted, ref } from 'vue';
import { onBeforeRouteUpdate } from 'vue-router';
export function useCategory() {

    const categoryData = ref({})
    const route = useRoute()

    const getCategory = async (id = route.params.id) => {
        const res = await getCategoryAPI(id)
        categoryData.value = res.data.result
    }
    onBeforeRouteUpdate((to) => {
        getCategory(to.params.id)
    })
    onMounted(()=>getCategory() )
    return { categoryData }
}