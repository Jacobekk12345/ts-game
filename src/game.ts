import { startingRooms, defaultState, type State, type Room } from "./state.ts";
import { renderRooms, updateInfo, actionVerification } from "./render.ts";
import { roomsContainer, leftBtn, rightBtn, actionBtn } from "./dom.ts";

export type Direction = "left" | "right";

export class Game {
    private rooms!: Room[];
    private state!: State;

    constructor() {
        this.rooms = startingRooms();
        renderRooms(this.rooms, roomsContainer);
    }

    start(): void {
        this.state = defaultState();

        leftBtn.disabled = true;
        rightBtn.disabled = false;
        actionBtn.disabled = false;

        updateInfo(this.state, this.rooms);
    }

    private finishGame(): void {
        leftBtn.disabled = true;
        rightBtn.disabled = true;
        actionBtn.disabled = true;
    }

    private spendEnergy(): void {
        this.state.energy -= 1;

        actionVerification(this.state);

        if (this.state.energy == 0 || this.state.gameState == "win") {
            if (this.state.gameState != "win")
                this.state.gameState = "defeat";

            this.finishGame();
        }
        
        updateInfo(this.state, this.rooms);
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
                break;
            }
        }
        this.spendEnergy();
    }

}