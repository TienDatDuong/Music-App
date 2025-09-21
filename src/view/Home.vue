<template>
    <div class="bg-black flex flex-col justify-center min-h-screen gap-4 p-8">   
        <div class="w-full flex justify-center h-50%">
            <img src="@/assets/img-math.jpg" alt="img-math" class="w-full h-[35vh]"/>
        </div>
        <div class="flex gap-4 flex-col w-full mt-8">
            <button @click="$router.push('/game')" class="bg-yellow-500 text-black p-2 w-full rounded-md font-bold hover:bg-yellow-600 transition-colors">
            Chơi Game
            </button>
            <button @click="$router.push('/scoreboard')" class="bg-pink-500 text-black p-2 rounded-md w-full font-bold hover:bg-pink-600 transition-colors">
            Score Board
            </button>
            <button @click="$router.push('/info')" class="bg-blue-500 text-black bold p-2 rounded-md w-full font-bold hover:bg-blue-600 transition-colors">
            Info
            </button>
        </div>
    </div>
</template>

<script setup>

</script>

<style scoped>

</style>
