import './style.css'
import { Game } from './game.ts';
import { leftBtn, rightBtn, actionBtn, restartBtn } from './dom.ts';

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
