const OPPOSITE = {
    top_left: "bottom_right",
    top_right: "bottom_left",
    bottom_left: "top_right",
    bottom_right: "top_left"
};

const WALK_AWAY = { x: 40, y: 80 };
const DIG = { sideways: 50, height: 13, walkAway: 75 };
const FRONT_ROW = 700;

const MANCALA_CHAIRS = { sideways: 60, upright: 36, floor: 0 };

export function getTableMiddle(image) {
    const frame = image.frame;

    return { x: frame.x + frame.cutWidth / 2, y: frame.y + frame.cutHeight / 2 };
}

export function getTableSeats(game, middle, firstFacing, findFourChairs) {
    if(game === "treasurehunt") {
        return getDigSpots(middle);
    }

    if(game === "mancala") {
        return getChairs(middle, "bottom_right", MANCALA_CHAIRS);
    }

    return getChairs(middle, firstFacing, findFourChairs);
}

function getChairs(middle, firstFacing, chairs) {
    const walkLeft = firstFacing === "bottom_right" || firstFacing === "top_left";

    return [firstFacing, OPPOSITE[firstFacing]].map((facing) => {
        const x = facing.endsWith("right") ? middle.x - chairs.sideways : middle.x + chairs.sideways;
        const chairY = facing.startsWith("bottom") ? middle.y - chairs.upright : middle.y + chairs.upright;
        const y = chairY + chairs.floor;
        const awayX = walkLeft ? x - WALK_AWAY.x : x + WALK_AWAY.x;

        return { x, y, facing, walkAway: { x: awayX, y: y + WALK_AWAY.y } };
    });
}

function getDigSpots(middle) {
    const y = middle.y - DIG.height;
    const awayY = middle.y > FRONT_ROW ? middle.y - DIG.walkAway : middle.y + DIG.walkAway;
    const left = middle.x - DIG.sideways;
    const right = middle.x + DIG.sideways;

    return [
        { x: left, y, facing: "bottom_right", walkAway: { x: left, y: awayY } },
        { x: right, y, facing: "bottom_left", walkAway: { x: right, y: awayY } }
    ];
}
