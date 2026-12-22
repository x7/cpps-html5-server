import { getWorld } from "./api.js";

const ROOMS = {
    modern: [
        "Town", "Clothes Shop", "Dance Club", "Coffee Shop", "Snow Forts", "Plaza", "Pet Shop", "Pizza Parlor",
        "Beach", "Lighthouse", "Beacon", "Iceberg", "Boiler Room", "Cove", "Docks", "Ski Village", "Ski Hill",
        "School", "Puffle Wild", "Mine Shack", "Dojo", "Fire Dojo", "Water Dojo", "Snow Dojo", "Book Room", "Lounge",
        "Pirate Ship", "Ship Hold", "Ship Nest", "Ski Lodge", "Attic", "Agent Lobby", "Stadium", "Ship Quarters",
        "Cloud Forest", "Everyday Phoning Facility", "Box Dimension", "Ice Rink", "Forest", "Dojo Courtyard",
        "Skate Park", "Puffle Park", "Puffle Hotel Lobby", "Puffle Hotel Spa", "Puffle Hotel Roof", "Berry Mall",
        "Cave", "Cave Mine", "Mine", "Hidden Lake", "Underwater", "Igloo", "Backyard"
    ],
    old: [
        "Town", "Snow Forts", "Dock", "Beach", "Plaza", "Forest", "Cove", "Lighthouse", "Beacon", "Ice Rink",
        "Stadium", "Mine Shack", "Iceberg", "Ski Village", "Ski Hill", "Dojo Courtyard", "Ski Lodge", "Lodge Attic",
        "Everyday Phoning Facility", "EPF Command Room", "EPF VR Room", "Dojo", "Ninja Hideout", "Fire Dojo",
        "Water Dojo", "Recycling Plant", "Mine", "Underground Pool", "Cave Mine", "Boiler Room", "Coffee Shop",
        "Book Room", "Night Club", "Lounge", "Gift Shop", "Pet Shop", "Stage", "Pizza Parlor", "Migrator",
        "Ship Hold", "Captain's Quarters", "Crow's Nest", "Hidden Lake", "Underwater", "Igloo"
    ]
};

const PRIVATE_ROOMS = ["Igloo", "Backyard"];

export function listRooms(players, extraNames = []) {
    const names = new Set([...ROOMS[getWorld()], ...players.map((player) => player.room), ...extraNames].filter(Boolean));
    const rooms = [...names].map((name) => ({ name: name, people: players.filter((player) => player.room === name) }));

    return rooms.sort((first, second) => second.people.length - first.people.length);
}

export function listPublicRooms(players) {
    return listRooms(players).filter((room) => !PRIVATE_ROOMS.includes(room.name));
}
