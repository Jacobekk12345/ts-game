import { startingRooms, defaultState, type State, type Room } from "./state.ts";
import { renderRooms, updateInfo } from "./render.ts";
import { roomsContainer, leftBtn, rightBtn, actionBtn } from "./dom.ts";

export type Direction = "left" | "right";

export class Game {
    private rooms!: Room[];
    private state!: State;

    constructor() {
        this.start();
        renderRooms(this.rooms, roomsContainer);
    }

    start(): void {
        this.rooms = startingRooms();
        this.state = defaultState();

        leftBtn.disabled = false;
        rightBtn.disabled = false;
        actionBtn.disabled = false;

        updateInfo(this.state);
    }

    private finishGame(): void {
        leftBtn.disabled = true;
        rightBtn.disabled = true;
        actionBtn.disabled = true;
    }

    private spendEnergy(): void {
        this.state.energy -= 1;
        
        if (this.state.energy == 0) {
            this.state.gameState = "defeat";
            this.finishGame();
        }

        updateInfo(this.state);
    }

    move(direction: Direction): void {
        if (direction == "left") {
            rightBtn.disabled = false;

            this.state.room -= 1;
            if (this.state.room == 1) {
                leftBtn.disabled = true;
            }
        }
        else if (direction == "right") {
            leftBtn.disabled = false;
            
            this.state.room += 1;
            if (this.state.room == this.rooms.length) {
                rightBtn.disabled = true;
            }
        }
        this.spendEnergy();
    }

    action(): void {

    }

}