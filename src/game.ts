import { startingRooms, defaultState, type State, type Room } from "./state.ts";
import { renderRooms, updateInfo, actionVerification } from "./render.ts";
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
            if (this.state.gameState != "win")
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
        actionVerification(this.state);
        this.spendEnergy();
    }

    action(): void {
        switch(this.state.room) {
            // Recepcja
            case 1: {
                this.state.card = true;
                break;
            }
            // Magazyn
            case 2: {
                this.state.fuse = true;
                break;
            }
            // Serwerownia
            case 3: {
                this.state.power = true;
                break;
            }
            // Wyjscie
            case 4: {
                this.state.gameState = "win";
                this.finishGame();
                break;
            }
        }
        this.spendEnergy();
    }

}