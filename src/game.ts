import { startingRooms, defaultState, type State, type Room } from "./state.ts";

export type Direction = "left" | "right";

export class Game {
    rooms!: Room[];
    state!: State;
    
    constructor() {
        this.start();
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