import { type Room } from "./state.ts";

export function renderRooms(rooms: Room[], roomsContainer: HTMLDivElement) {
    rooms.forEach(room => {
        const newRoom: HTMLDivElement = document.createElement("div");
        newRoom.classList.add("room");
        newRoom.id = `room${room.id}`;
        newRoom.textContent = room.name;

        roomsContainer.appendChild(newRoom);
    });
}