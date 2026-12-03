import { type Room, type State } from "./state.ts";

const energyLabel = document.getElementById("energy") as HTMLSpanElement | null;
const cardLabel = document.getElementById("card") as HTMLSpanElement | null;
const fuseLabel = document.getElementById("fuse") as HTMLSpanElement | null;
const powerLabel = document.getElementById("power") as HTMLSpanElement | null;

export function renderRooms(rooms: Room[], roomsContainer: HTMLDivElement | null) {
    if (!roomsContainer)
        return;

    rooms.forEach(room => {
        const newRoom: HTMLDivElement = document.createElement("div");
        newRoom.classList.add("room");
        newRoom.id = `room${room.id}`;
        newRoom.textContent = room.name;

        roomsContainer.appendChild(newRoom);
    });
}

export function updateInfo(state: State): void {
    energyLabel!.textContent = String(state.energy);
    cardLabel!.textContent = state.card ? "tak" : "nie";
    fuseLabel!.textContent = state.fuse ? "tak" : "nie";
    powerLabel!.textContent = state.power ? "tak" : "nie";
}