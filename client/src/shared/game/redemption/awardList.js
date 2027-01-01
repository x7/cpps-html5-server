export function getAwardList({ items, cards, coins }) {
    const awards = [
        ...items.map((itemId) => ({ type: "item", value: itemId })),
        ...cards.map((cardId) => ({ type: "card", value: cardId }))
    ];

    return coins > 0 ? [...awards, { type: "coins", value: coins }] : awards;
}
