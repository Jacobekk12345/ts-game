function getElement<T extends HTMLElement>(selector: string): T {
    const element = document.querySelector<T>(selector);
    if (!element)
        throw new Error(`${selector} not found`);
    return element;
}

export const roomsContainer = getElement<HTMLDivElement>(".roomsContainer");

export const leftBtn = getElement<HTMLButtonElement>("#leftBtn");
export const rightBtn = getElement<HTMLButtonElement>("#rightBtn");
export const actionBtn = getElement<HTMLButtonElement>("#actionBtn");
export const restartBtn = getElement<HTMLButtonElement>("#restartBtn");

export const energyLabel = getElement<HTMLSpanElement>("#energy"); 
export const cardLabel = getElement<HTMLSpanElement>("#card");
export const fuseLabel = getElement<HTMLSpanElement>("#fuse");
export const powerLabel = getElement<HTMLSpanElement>("#power");

export const finishLabel = getElement<HTMLParagraphElement>("#finish");;

export function getRooms(): NodeListOf<HTMLDivElement> {
    return document.querySelectorAll<HTMLDivElement>(".room");
}
