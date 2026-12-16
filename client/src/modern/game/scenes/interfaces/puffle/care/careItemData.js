import { getCareItems } from "../../../../puffles/puffleHelper";

const DISLIKES = 0;
const LIKES = 2;
const FAVOURITE = 3;

export function getCareItem(scene, id) {
    const info = scene.cache.json.get("puffle_care_items")[id];
    if(info == null) {
        return null;
    }

    return { id: Number(id), quantity: getCareItems()[id] ?? 0, info, reaction: info.reaction[scene.puffle.type] };
}

export function getTabItems(scene, tab) {
    const items = [];
    for(const id of Object.keys(getCareItems())) {
        const item = getCareItem(scene, id);
        if(item?.info.type === tab && item.quantity > 0) {
            items.push(item);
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
