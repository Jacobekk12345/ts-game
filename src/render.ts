import { type Room, type State } from "./state.ts";
import { energyLabel, cardLabel, fuseLabel, powerLabel } from "./dom.ts";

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