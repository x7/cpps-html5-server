export const SORT_MENU = [
    { type: "head", text: "Head Items" },
    { type: "face", text: "Face Items" },
    { type: "neck", text: "Neck Items" },
    { type: "body", text: "Body Items" },
    { type: "hand", text: "Hand Items" },
    { type: "feet", text: "Feet Items" },
    { type: "colour", text: "Colors" },
    { type: "award", text: "Other Items", other: true },
    { type: "all", text: "All Items" }
];

export const OTHER_MENU = [
    { type: "flag", text: "Pins/Flags", row: 6 },
    { type: "other", text: "Awards", row: 7 },
    { type: "photo", text: "Backgrounds", row: 8 }
];

// where the swf paper_doll_mc, photo_mc and flag_mc sit on our 2x card
export const PAPER_DOLL = {
    origin: { x: 441.5, y: 445.8 },
    photo: { x: 236.1, y: 240 },
    pin: { x: 288.5, y: 326, scale: 0.66 }
};

export const MENU_ITEM = { x: 769, y: 143, width: 266, rowHeight: 64, otherOffset: 264 };
export const MENU_TEXT = { x: 902, y: 162.4 };