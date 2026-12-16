import { Penguin } from "./Art.jsx";

function groupByRoom(players) {
    const rooms = {};
    for(const player of players) {
        const room = player.room ?? "Not in a room";
        rooms[room] = rooms[room] ?? [];
        rooms[room].push(player);
    }

    return Object.entries(rooms).sort(([first], [second]) => first.localeCompare(second));
}

export default function RoomList({ players, showServer }) {
    return (
        <div className="rooms">
            {groupByRoom(players).map(([room, list]) => (
                <section key={room} className="room">
                    <h2>{room}<span className="count">{list.length}</span></h2>
                    <div className="room-players">
                        {list.map((player) => (
                            <a key={player.id} className="room-player" href={"/admin/players/" + player.id}>
                                <Penguin penguin={player} size={48} />
                                <span>{player.username}</span>
                                {showServer && <span className="player-server">{player.server || "Choosing a server"}</span>}
                            </a>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
