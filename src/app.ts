import './style.css'
import { Game } from './game.ts';

const leftBtn = document.getElementById("leftBtn") as HTMLButtonElement | null;
const rightBtn = document.getElementById("rightBtn") as HTMLButtonElement | null;
const actionBtn = document.getElementById("actionBtn") as HTMLButtonElement | null;
const restartBtn = document.getElementById("restartBtn") as HTMLButtonElement | null;

const game: Game = new Game();
game.start();

leftBtn?.addEventListener("click", () => {
    game.move("left");
});

rightBtn?.addEventListener("click", () => {
    game.move("right");
})

actionBtn?.addEventListener("click", () => {
    game.action();
})

restartBtn?.addEventListener("click", () => {
    game.start();
})
