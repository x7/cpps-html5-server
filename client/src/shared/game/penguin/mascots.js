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

export function isMascot(username) {
    return MASCOTS.includes(username.toLowerCase());
}
