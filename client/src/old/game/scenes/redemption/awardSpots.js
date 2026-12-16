const MIDDLE_X = 780;

const SINGLE_ROW = { y: 488, spacing: 246, size: 112 };
const TOP_ROW = { y: 458, spacing: 198, size: 160 };
const BOTTOM_ROW = { ...TOP_ROW, y: 658 };
const MOST_IN_SINGLE_ROW = 4;

export function getAwardSpots(awardCount) {
    if(awardCount <= MOST_IN_SINGLE_ROW) {
        return { spots: getRow(SINGLE_ROW, awardCount), size: SINGLE_ROW.size };
    }

    const topCount = Math.ceil(awardCount / 2);
    const spots = [...getRow(TOP_ROW, topCount), ...getRow(BOTTOM_ROW, awardCount - topCount)];

    return { spots, size: TOP_ROW.size };
}

function getRow(row, count) {
    const firstX = MIDDLE_X - (count - 1) * row.spacing / 2;
    const spots = [];
    for(let column = 0; column < count; column++) {
        spots.push({ x: firstX + column * row.spacing, y: row.y });
    }

    return spots;
}
