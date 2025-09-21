import { defineStore } from "pinia"

export const useGameStore = defineStore("game", {
  state: () => ({
    currentScore: 0,
    currentQuestion: 1,
    isGameActive: false,
    playerName: "",
    leaderboard: JSON.parse(localStorage.getItem("mathGameLeaderboard") || "[]")
  }),

  actions: {
    startGame(playerName) {
      this.playerName = playerName
      this.currentScore = 0
      this.currentQuestion = 1
      this.isGameActive = true
    },

    correctAnswer() {
      this.currentScore += 1
      this.currentQuestion += 1
    },

    gameOver() {
      this.isGameActive = false
      if (this.playerName) {
        this.addToLeaderboard(this.playerName, this.currentScore)
      }
    },

    addToLeaderboard(name, score) {
      const existingPlayer = this.leaderboard.find(player => player.name === name)
      
      if (existingPlayer) {
        if (score > existingPlayer.score) {
          existingPlayer.score = score
        }
      } else {
        this.leaderboard.push({ name, score })
      }
      
      // Sắp xếp theo điểm cao nhất
      this.leaderboard.sort((a, b) => b.score - a.score)
      
      // Lưu vào localStorage
      localStorage.setItem("mathGameLeaderboard", JSON.stringify(this.leaderboard))
    },

    resetGame() {
      this.currentScore = 0
      this.currentQuestion = 1
      this.isGameActive = false
      this.playerName = ""
    }
  },

  getters: {
    topPlayers: (state) => state.leaderboard.slice(0, 10)
  }
})
