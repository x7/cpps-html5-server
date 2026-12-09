import { useEffect, useState } from "react";
import { request } from "../api.js";
import PageHead from "../components/PageHead.jsx";
import PlayerStatus from "../components/PlayerStatus.jsx";
import Pager from "../components/Pager.jsx";
import { Penguin } from "../components/Art.jsx";
import Overview from "../components/Overview.jsx";

const STORAGE_KEY = "players-page";

function readSaved() {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");

    return { search: saved.search ?? "", page: saved.page ?? 1 };
}

export default function Players({ notify }) {
    const [search, setSearch] = useState(() => readSaved().search);
    const [page, setPage] = useState(() => readSaved().page);
    const [result, setResult] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            request("GET", `/players?search=${encodeURIComponent(search)}&page=${page}`)
                .then((data) => {
                    setResult(data);
                    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ search, page: data.page }));
                })
                .catch((error) => notify(error.message, "bad"));
        }, 200);

        return () => clearTimeout(timer);
    }, [search, page, notify]);

    const changeSearch = (value) => {
        setSearch(value);
        setPage(1);
    };

    const changePage = (value) => {
        setPage(value);
        window.scrollTo({ top: 0 });
    };

    const players = result?.players;
    const detail = result == null ? "Loading…" : `${result.total} penguins · page ${result.page} of ${result.pages}`;

    return (
        <>
            <PageHead title="Players" detail={detail}>
                <input className="search" placeholder="Search penguin names" value={search} onChange={(event) => changeSearch(event.target.value)} autoFocus />
            </PageHead>

            <Overview />

            <div className="cards">
                {players != null && players.map((player) => (
                    <a key={player.id} className="player-card" href={"/admin/players/" + player.id}>
                        <Penguin penguin={player} size={64} />
                        <span className="player-card-text">
                            <span className="player-name">{player.username}</span>
                            <span className="mono">#{player.id}</span>
                            <PlayerStatus player={player} />
                        </span>
                    </a>
                ))}
            </div>

            {players != null && players.length === 0 && <div className="empty">No penguins match “{search}”.</div>}

            {result != null && <Pager page={result.page} pages={result.pages} onChange={changePage} />}
        </>
    );
}
