import { startingRooms, defaultState, type State, type Room } from "./state.ts";
import { renderRooms } from "./render.ts";

export type Direction = "left" | "right";

const roomsContainer = document.getElementById("roomsContainer") as HTMLDivElement | null;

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
    }

    move(direction: Direction): void {
        console.log(direction);
    }

    action(): void {

    }

    update(): void {

    }
}