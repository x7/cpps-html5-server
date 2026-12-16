import { getCareItems } from "../../../../puffles/puffleHelper";

const DISLIKES = 0;
const LIKES = 2;
const FAVOURITE = 3;

export function getTabItems(scene, tab) {
    const itemData = scene.cache.json.get("puffle_care_items");
    const items = [];
    for(const [id, quantity] of Object.entries(getCareItems())) {
        const info = itemData[id];
        if(info?.type === tab && quantity > 0) {
            items.push({ id: Number(id), quantity, info, reaction: info.reaction[scene.puffle.type] });
        }
    }

    if(tab !== "play") {
        return items;
    }

    return [...items.filter(isLiked), ...items.filter((item) => !isLiked(item))];
}

export function isLiked(item) {
    return item.reaction === LIKES;
}

export function isFavourite(item) {
    return item.reaction === FAVOURITE;
}

export function isDisliked(item) {
    return item.reaction === DISLIKES;
}
