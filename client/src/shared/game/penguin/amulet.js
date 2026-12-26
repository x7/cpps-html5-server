export const AMULET = 3032;

const playerGems = {};

export function getGemFrame(frame, gems) {
    return [frame, ...gems].join("_");
}

export function getItemFrame(folder, itemId, username) {
    const frame = `${folder}/${itemId}`;
    if(Number(itemId) !== AMULET) {
        return frame;
    }

    return getGemFrame(frame, playerGems[username] ?? []);
}

export function setPlayerGems(username, gems) {
    playerGems[username] = gems;
}

export function refreshAmulet(container, folder, username) {
    for(const image of container.list) {
        if(image.texture?.key === `${folder}_${AMULET}`) {
            image.setFrame(getItemFrame(folder, AMULET, username));
        }
    }
}
