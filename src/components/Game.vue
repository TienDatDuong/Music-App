<template>
  <div class="bg-black min-h-screen flex flex-col items-center justify-center p-8">
    <div v-if="!gameStore.isGameActive" class="text-center">
      <h1 class="text-4xl font-bold text-white mb-8">Game Toán Học</h1>
      <div class="bg-gray-800 p-6 rounded-lg max-w-md">
        <input 
          v-model="playerName" 
          type="text" 
          placeholder="Nhập tên của bạn"
          class="w-full p-3 mb-4 rounded text-black text-center text-lg"
        />
        <button 
          @click="startGame"
          :disabled="!playerName.trim()"
          class="w-full bg-green-500 text-black p-3 rounded font-bold text-lg disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          Bắt Đầu Chơi
        </button>
      </div>
    </div>

    <div v-else class="text-center max-w-2xl w-full">
      <div class="bg-gray-800 p-6 rounded-lg">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-white">Câu {{ gameStore.currentQuestion }}</h2>
          <div class="text-yellow-400 text-xl font-bold">Điểm: {{ gameStore.currentScore }}</div>
        </div>
        
        <div class="bg-white p-8 rounded-lg mb-6">
          <div class="text-4xl font-bold text-black mb-4">{{ question }}</div>
          <div class="text-2xl text-gray-600">= {{ correctAnswer }}</div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <button 
            @click="checkAnswer(true)"
            class="bg-green-500 text-black p-4 rounded font-bold text-xl hover:bg-green-600 transition-colors"
          >
            Đúng
          </button>
          <button 
            @click="checkAnswer(false)"
            class="bg-red-500 text-black p-4 rounded font-bold text-xl hover:bg-red-600 transition-colors"
          >
            Sai
          </button>
        </div>
      </div>
    </div>

    <div v-if="showResult" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white p-8 rounded-lg text-center max-w-md">
        <h2 class="text-2xl font-bold mb-4">{{ isCorrect ? "Chính xác! " : "Sai rồi! " }}</h2>
        <p class="text-lg mb-6">Điểm của bạn: {{ gameStore.currentScore }}</p>
        <button 
          @click="nextQuestion"
          class="bg-blue-500 text-white p-3 rounded font-bold text-lg hover:bg-blue-600 transition-colors"
        >
          {{ isCorrect ? "Câu tiếp theo" : "Kết thúc game" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { useGameStore } from "../store/song.js"
import { useRouter } from "vue-router"

const router = useRouter()
const gameStore = useGameStore()

const playerName = ref("")
const showResult = ref(false)
const isCorrect = ref(false)

const question = ref("")
const correctAnswer = ref(0)
const userAnswer = ref(null)

const generateQuestion = () => {
  const operations = ["+", "-", "*"]
  const operation = operations[Math.floor(Math.random() * operations.length)]
  
  let num1, num2, answer
  
  switch (operation) {
    case "+":
      num1 = Math.floor(Math.random() * 50) + 1
      num2 = Math.floor(Math.random() * 50) + 1
      answer = num1 + num2
      break
    case "-":
      num1 = Math.floor(Math.random() * 50) + 20
      num2 = Math.floor(Math.random() * 20) + 1
      answer = num1 - num2
      break
    case "*":
      num1 = Math.floor(Math.random() * 12) + 1
      num2 = Math.floor(Math.random() * 12) + 1
      answer = num1 * num2
      break
  }
  
  question.value = `${num1} ${operation} ${num2}`
  correctAnswer.value = answer
  
  // Tạo câu trả lời sai ngẫu nhiên
  const wrongAnswer = answer + (Math.random() > 0.5 ? Math.floor(Math.random() * 10) + 1 : -(Math.floor(Math.random() * 10) + 1))
  correctAnswer.value = Math.random() > 0.5 ? answer : wrongAnswer
}

const startGame = () => {
  if (playerName.value.trim()) {
    gameStore.startGame(playerName.value.trim())
    generateQuestion()
  }
}

const checkAnswer = (userChoice) => {
  const actualAnswer = eval(question.value)
  isCorrect.value = (userChoice && correctAnswer.value === actualAnswer) || (!userChoice && correctAnswer.value !== actualAnswer)
  
  if (isCorrect.value) {
    gameStore.correctAnswer()
  } else {
    gameStore.gameOver()
  }
  
  showResult.value = true
}

const nextQuestion = () => {
  showResult.value = false
  if (isCorrect.value) {
    generateQuestion()
  } else {
    router.push("/scoreboard")
  }
}

onMounted(() => {
  if (gameStore.isGameActive) {
    generateQuestion()
  }
})
</script>
