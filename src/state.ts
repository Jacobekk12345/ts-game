export const MAX_ENERGY: number = 10;

export type GameState = "playing" | "defeat" | "win";

export type State = {
    room: number,
    energy: number,
    card: boolean,
    fuse: boolean,
    power: boolean,
    gameState: GameState,
}

export type Room = {
    name: string,
    help: string,
}

export function defaultState(): State {
    return {
        room: 0,
        energy: MAX_ENERGY,
        card: false,
        fuse: false,
        power: false,
        gameState: "playing",
        items: [],
    }
}

export const ROOMS: readonly Room[] = [
    {name: "Recepcja", help: "Podnies karte"},
    {name: "Magazyn", help: "Wlacz bezpiecznik"},
    {name: "Serwerownia", help: "Napraw zasilanie"},
    {name: "Wyjscie", help: "Wyjdz"}
]
