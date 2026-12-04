export const MAX_ENERGY: number = 10;

export type GameState = "playing" | "defeat" | "win";

export type State = {
    room: number,
    energy: number,
    card: boolean,
    fuse: boolean,
    power: boolean,
    gameState: GameState
}

export type Room = {
    id: number,
    name: string,
    help: string
}

export function defaultState(): State {
    return {
        room: 1,    
        energy: MAX_ENERGY,
        card: false,
        fuse: false,
        power: false,
        gameState: "playing",
    }
}

export function startingRooms(): Room[] {
    return [
        {id: 1, name: "Recepcja", help: "Podnies karte"},
        {id: 2, name: "Magazyn", help: "Wlacz bezpiecznik"},
        {id: 3, name: "Serwerownia", help: "Napraw zasilanie"},
        {id: 4, name: "Wyjscie", help: "Wyjdz"}
    ]
}