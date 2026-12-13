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
    pin: { x: 288.5, y: 326, scale: 0.66 },
    body: { x: 307, y: 317 },
    outline: { x: 301, y: 314 },
    crop: { x: 236, y: 238, size: 411 }
};

export const MENU_ITEM = { x: 769, y: 143, width: 266, rowHeight: 64, otherOffset: 264 };
export const MENU_TEXT = { x: 902, y: 162.4 };

export const INVENTORY_GRID = { x: 750.1, y: 248, spacing: 132, columns: 3, rows: 4 };
export const INVENTORY_AWARD_TYPES = ["flag", "other", "photo"];
export const INVENTORY_TYPE_SLOTS = { flag: "pin", photo: "background", colour: "color" };

// server item type ids to sort menu types
export const INVENTORY_TYPES = { 1: "head", 2: "face", 3: "neck", 4: "body", 5: "hand", 6: "feet", 7: "flag", 8: "photo", 9: "other", 10: "colour" };
