import { createMemoryHistory, createRouter } from "vue-router";

import HomeView from "../view/Home.vue";
import GameView from "../components/Game.vue";
import ScoreBoardView from "../components/ScoreBoard.vue";
import InfoView from "../components/Info.vue";

const routes = [
  { path: "/", component: HomeView },
  { path: "/game", component: GameView },
  { path: "/scoreboard", component: ScoreBoardView },
  { path: "/info", component: InfoView },
];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
