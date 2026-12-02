import { startingRooms, defaultState, type State, type Room } from "./state.ts";
import { renderRooms } from "./render.ts";

export type Direction = "left" | "right";

const roomsContainer = document.getElementById("roomsContainer") as HTMLDivElement | null;

export class Game {
    rooms!: Room[];
    state!: State;

    constructor() {
        this.start();
        renderRooms(this.rooms, roomsContainer);
    }

    start() {
        this.rooms = startingRooms();
        this.state = defaultState();
    }

    move(direction: Direction) {
        console.log(direction);
    }

    action() {

    }
}