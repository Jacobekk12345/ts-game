import { startingRooms, defaultState, type State, type Room } from "./state.ts";
import { renderRooms, updateInfo } from "./render.ts";
import { roomsContainer } from "./dom.ts";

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
        updateInfo(this.state);
    }

    move(direction: Direction): void {
        if (direction == "left") {
            this.state.room -= 1;
            if (this.state.room == 1) {

            }
        }
        else if (direction == "right") {
            this.state.room += 1;
            if (this.state.room == this.rooms.length) {

            }
        }

        updateInfo(this.state);
    }

    action(): void {

    }

}