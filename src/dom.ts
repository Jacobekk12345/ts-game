export const roomsContainer = document.querySelector(".roomsContainer") as HTMLDivElement;

export const leftBtn = document.getElementById("leftBtn") as HTMLButtonElement;
export const rightBtn = document.getElementById("rightBtn") as HTMLButtonElement;
export const actionBtn = document.getElementById("actionBtn") as HTMLButtonElement;
export const restartBtn = document.getElementById("restartBtn") as HTMLButtonElement;

export const energyLabel = document.getElementById("energy") as HTMLSpanElement; 
export const cardLabel = document.getElementById("card") as HTMLSpanElement;
export const fuseLabel = document.getElementById("fuse") as HTMLSpanElement;
export const powerLabel = document.getElementById("power") as HTMLSpanElement;

export const finishLabel = document.getElementById("finish") as HTMLParagraphElement;

export function getRooms(): NodeListOf<HTMLDivElement> {
    return document.querySelectorAll(".room");
}
