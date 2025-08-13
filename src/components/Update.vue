<template> 
<Header />
<h2> Update page</h2>
</template>

<script>
import Header from './Header.vue';

export default {
   name:'UpdatePage',
   components:{
    Header
   },
   mounted(){
    let user =localStorage.getItem('user');
    if(!user){
        this.$router.push({name:'SignUp'})
    }
}
}
</script>

