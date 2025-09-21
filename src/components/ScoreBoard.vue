<template>
  <div class="bg-black min-h-screen flex flex-col items-center justify-center p-8">
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold text-white mb-4">Bảng Điểm Cao</h1>
      <button 
        @click="$router.push('/')"
        class="bg-blue-500 text-black p-3 rounded font-bold hover:bg-blue-600 transition-colors"
      >
        Về Trang Chủ
      </button>
    </div>

    <div class="bg-gray-800 p-6 rounded-lg max-w-2xl w-full">
      <div v-if="gameStore.leaderboard.length === 0" class="text-center text-white text-xl">
        Chưa có điểm số nào!
      </div>
      
      <div v-else class="space-y-4">
        <div 
          v-for="(player, index) in gameStore.topPlayers" 
          :key="index"
          class="flex items-center justify-between bg-gray-700 p-4 rounded-lg"
        >
          <div class="flex items-center space-x-4">
            <div 
              class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg"
              :class="getRankColor(index)"
            >
              {{ index + 1 }}
            </div>
            <span class="text-white text-xl font-semibold">{{ player.name }}</span>
          </div>
          <div class="text-yellow-400 text-2xl font-bold">{{ player.score }}</div>
        </div>
      </div>
    </div>

    <div class="mt-8">
      <button 
        @click="playAgain"
        class="bg-green-500 text-black p-4 rounded font-bold text-xl hover:bg-green-600 transition-colors mr-4"
      >
        Chơi Lại
      </button>
      <button 
        @click="clearScores"
        class="bg-red-500 text-black p-4 rounded font-bold text-xl hover:bg-red-600 transition-colors"
      >
        Xóa Điểm
      </button>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from "../store/song.js"
import { useRouter } from "vue-router"

const router = useRouter()
const gameStore = useGameStore()

const getRankColor = (index) => {
  switch (index) {
    case 0: return "bg-yellow-500 text-black"
    case 1: return "bg-gray-400 text-black"
    case 2: return "bg-orange-600 text-white"
    default: return "bg-gray-600 text-white"
  }
}

const playAgain = () => {
  gameStore.resetGame()
  router.push("/game")
}

const clearScores = () => {
  if (confirm("Bạn có chắc muốn xóa tất cả điểm số?")) {
    gameStore.leaderboard = []
    localStorage.removeItem("mathGameLeaderboard")
  }
}
</script>
