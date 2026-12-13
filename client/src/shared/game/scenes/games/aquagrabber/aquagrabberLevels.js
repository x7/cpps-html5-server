// clips each level builds before loading, [parent, name, depth, x, y, media, extra]
// parent "creatures" means mc.creatures, "" is mc itself
const CLAM_WATERS = {
    clips: [
        ["", "kraken", -1, 1140, 1340, "kraken"],
        ["creatures", "mullet", 1, 880, 1470, "mullet"],
        ["creatures", "fluffy", 2, 960, 2405, "fluffy"],
        ["creatures", "clam_small1", 3, 424, 735, "clamSmall"],
        ["creatures", "fluffy2", 4, 600, 1300, "fluffy"],
        ["creatures", "fluffy3", 5, 600, 500, "fluffy"],
        ["creatures", "clam_small2", 6, 637, 1227, "clamSmall"],
        ["creatures", "clam_small3", 7, 610, 1820, "clamSmall"],
        ["creatures", "clam_small4", 8, 1457, 814, "clamSmall"],
        ["creatures", "clam_small5", 9, 1437, 1176, "clamSmall"],
        ["creatures", "clam_big_back", 10, 250, 2700, "clamBig"],
        ["", "clam_big_front", 2999, 250, 2700, "clamBig"],
        ["", "shippart1", 501, 1606, 2790, "shippartL1"],
        ["", "shippart2", 502, 400, 2645, "shippartL1"],
        ["", "crater1", 521, 200, 1510, "crater"],
        ["", "crater2", 522, 910, 1790, "crater"],
        ["", "bgController", 543, 0, 0, null]
    ],
    tiles: "level1",
    player: [700, 120],
    depthFactor: 20,
    shipparts: 2,
    shippartsNeeded: 1,
    net: [720, 250],
    timeLimit: 1440,
    music: "music114",
    // the kraken only shows up one time in twenty
    rareClips: ["kraken"]
};

const PLANTS = [
    ["door1", 508, 1750, 970, 9, 5],
    ["door2", 509, 990, 1970, 6, 5],
    ["door3", 510, 600, 1200, 7, 5],
    ["door4", 511, 1825, 1765, 8, 5],
    ["starfish1", 512, 587, 962, 1, 1],
    ["starfish2", 513, 856, 1358, 1, 1],
    ["starfish3", 514, 1064, 1178, 1, 1],
    ["starfish4", 515, 1439, 1381, 1, 1],
    ["starfish5", 516, 1606, 951, 1, 1],
    ["starfish6", 517, 1557, 630, 1, 1],
    ["shellfish1", 518, 749, 766, 2, 2],
    ["shellfish2", 519, 628, 1429, 2, 2],
    ["shellfish3", 520, 860, 1056, 2, 2],
    ["shellfish4", 521, 1370, 1232, 2, 2],
    ["shellfish5", 522, 1852, 1518, 2, 2],
    ["shellfish6", 523, 1917, 1022, 2, 2],
    ["seaweed1", 524, 1114, 1097, 3, 3],
    ["seaweed2", 525, 1589, 1939, 3, 3],
    ["seaweed3", 526, 1580, 1260, 3, 3],
    ["seaweed4", 527, 1595, 568, 3, 3],
    ["anemones1", 528, 842, 747, 4, 4],
    ["anemones2", 529, 848, 1278, 10, 4],
    ["anemones3", 530, 626, 1538, 10, 4, { _xscale: -100 }],
    ["anemones4", 531, 1862, 1178, 10, 4],
    ["coral1", 532, 1506, 860, 5, 5, { _rotation: -90 }],
    ["coral2", 533, 1424, 1212, 5, 5]
];

const WINDY_PLANTS = [
    ["plantWindy1", 534, 1737, 4139],
    ["plantWindy2", 535, 1595, 4137],
    ["plantWindy3", 536, 1589, 3833, { _yscale: -100 }],
    ["plantWindy4", 537, 1500, 3836, { _yscale: -100 }],
    ["plantWindy5", 538, 1463, 4142],
    ["plantWindy6", 539, 1414, 4150]
];

const SODA_SEAS = {
    clips: [
        ["creatures", "puffy", 1, 500, 3750, "puffy"],
        ["creatures", "puffy2", 2, 300, 3950, "puffy"],
        ["creatures", "puffy3", 3, 700, 3950, "puffy"],
        ["creatures", "puffy4", 4, 500, 4150, "puffy"],
        ["creatures", "puffy5", 5, 2050, 4160, "puffy"],
        ["creatures", "puffy6", 6, 2050, 4160, "puffy"],
        ["creatures", "grandpuffy", 7, 1918, 3701, "grandpuffy"],
        ["", "grandbubbles", 3003, 1933, 3597, "grandpuffy"],
        ["creatures", "treasurepile", 8, 2581, 2560, "treasurePile"],
        ["creatures", "crabby", 9, 2000, 2560, "crabby"],
        ["creatures", "crabbyhouse", 10, 2000, 2560, "crabby"],
        ["creatures", "bait", 11, 170, 1000, "bait"],
        ["creatures", "fluffy", 12, 1235, 1620, "fluffy2"],
        ["creatures", "mullet", 13, 2416, 1350, "mullet2"],
        ...PLANTS.map(([name, depth, x, y, , , extra]) => ["", name, depth, x, y, "foilage", extra]),
        ...WINDY_PLANTS.map(([name, depth, x, y, extra]) => ["", name, depth, x, y, "foilage", extra]),
        ["", "shippart1", 501, 1024, 1096, "shippartL2"],
        ["", "shippart2", 502, 1411, 1954, "shippartL2"],
        ["", "shippart3", 503, 2022, 946, "shippartL2"],
        ["", "shippart4", 504, 2150, 1861, "shippartL2"],
        ["", "shippart5", 505, 413, 1416, "shippartL2"],
        ["", "shippart6", 506, 2368, 5188, "shippartL2"],
        ["", "shippart7", 507, -1000, -1000, "shippartL2"],
        ["", "crater1", 541, 340, 3360, "crater2"],
        ["", "crater2", 542, 2262, 2161, "crater2b"],
        ["", "bgController", 543, 0, 0, null]
    ],
    tiles: "level2",
    player: [1100, 130],
    depthFactor: 0,
    shipparts: 7,
    shippartsNeeded: 6,
    net: [1195, 250],
    timeLimit: 5760,
    music: "music115",
    rareClips: []
};

export const LEVELS = [null, CLAM_WATERS, SODA_SEAS];
export { PLANTS, WINDY_PLANTS };

export const CHALLENGE_STAMPS = [null, [null, 75, 82, 77, 88, 84], [null, 74, 83, 76, 89, 85]];
