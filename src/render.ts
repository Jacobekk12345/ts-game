import { type Room, type State } from "./state.ts";
import { energyLabel, cardLabel, fuseLabel, powerLabel, actionBtn } from "./dom.ts";

export function renderRooms(rooms: Room[], roomsContainer: HTMLDivElement) {
    if (!roomsContainer) {
        return;
    }

    rooms.forEach(room => {
        const newRoom: HTMLDivElement = document.createElement("div");
        newRoom.classList.add("room");
        newRoom.id = `room${room.id}`;
        newRoom.textContent = room.name;
        roomsContainer.appendChild(newRoom);
    });
}

export function updateInfo(state: State): void {
    energyLabel.textContent = String(state.energy);
    cardLabel.textContent = state.card ? "tak" : "nie";
    fuseLabel.textContent = state.fuse ? "tak" : "nie";
    powerLabel.textContent = state.power ? "tak" : "nie";
}

export function actionVerification(state: State):void {
    switch(state.room) {
        // Recepcja
        case 1: {
            if (state.card)
                actionBtn.disabled = true;
            else
                actionBtn.disabled = false;
            break;
        }
        // Magazyn
        case 2: {
            if (!state.card || state.fuse)
                actionBtn.disabled = true;
            else
                actionBtn.disabled = false;
            break;
        }
        // Serwerownia
        case 3: {
            if (!state.fuse || state.power)
                actionBtn.disabled = true;
            else
                actionBtn.disabled = false;
            break;
        }
        // Wyjscie
        case 4: {
            if (!state.power)
                actionBtn.disabled = true;
            else
                actionBtn.disabled = false;         
            break;
        }
    
    }
}