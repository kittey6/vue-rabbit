<template>
  <div>
    <router-view></router-view>
  </div>
  <div class="test">
  
  </div>
</template>

<script setup lang="ts">
import axios from 'axios';

// axios.get('baidu.com').then((resp)=>{
//   console.log(resp);
  
// })
</script>

<style scoped lang="scss">
.test{
  color: $priceColor;
}
</style>
