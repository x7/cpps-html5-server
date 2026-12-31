const MASCOTS = [
    "rockhopper",
    "aunt arctic",
    "cadence",
    "gary",
    "franky",
    "g billy",
    "petey k",
    "stompin bob",
    "sensei",
    "rookie",
    "phandler",
    "herbert"
];

const metMascots = new Set();

export function isMascot(username) {
    return MASCOTS.includes(username.toLowerCase());
}

export function rememberMascot(username) {
    if(isMascot(username)) {
        metMascots.add(username.toLowerCase());
    }
}

export function hasMetMascot(username) {
    return metMascots.has(username.toLowerCase());
}

export function forgetMascots() {
    metMascots.clear();
}
