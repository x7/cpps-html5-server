const PINS_PAGE_ID = 9001;
const MYSTERY_PAGE_ID = 10000;

export function createBook(data) {
    const categories = [...data.categories, { id: PINS_PAGE_ID, name: "Pins", pins: true }];

    const pages = [];
    for(const category of categories) {
        pages.push(category, ...getSubcategories(category));
    }

    pages.push({ id: MYSTERY_PAGE_ID, mystery: true });

    return { categories, pages };
}

function getSubcategories(category) {
    return category.categories ?? [];
}

function getAllStamps(categories) {
    return categories.flatMap((category) => [
        ...(category.stamps ?? []),
        ...getAllStamps(getSubcategories(category))
    ]);
}

export function findStamp(categories, stampId) {
    for(const category of categories) {
        const stamp = getAllStamps([category]).find((item) => item.id === stampId);
        if(stamp != null) {
            return { ...stamp, category: category.id };
        }
    }

    return null;
}

export function countStamps(categories) {
    return getAllStamps(categories).length;
}

export function getStampTotal(scene, categories) {
    const stamps = getAllStamps(categories);
    const ownedStamps = stamps.filter((stamp) => scene.owned.has(stamp.id));

    return `${ownedStamps.length}/${stamps.length}`;
}
