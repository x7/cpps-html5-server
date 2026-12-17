import { useCallback, useEffect, useState } from "react";
import { request } from "../api.js";
import { formatDate, timeAgo } from "../format.js";
import { StandingPenguin } from "../components/Art.jsx";
import Tabs from "../components/Tabs.jsx";
import Window from "../components/Window.jsx";

const REFRESH_MS = 10000;
const LISTS = [
    { key: false, label: "Waiting" },
    { key: true, label: "Denied" }
];

export default function Usernames({ notify }) {
    const [denied, setDenied] = useState(false);
    const [result, setResult] = useState(null);

    const load = useCallback(() => {
        request("GET", "/usernames?denied=" + denied).then(setResult).catch((error) => notify(error.message, "bad"));
    }, [denied, notify]);

    useEffect(() => {
        load();
        const timer = setInterval(load, REFRESH_MS);

        return () => clearInterval(timer);
    }, [load]);

    const review = async (penguin, action, message) => {
        try {
            await request("POST", `/usernames/${penguin.id}/${action}`, {});
            notify(`${penguin.username} was ${message}`, "good");
            load();
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    const changeList = (value) => {
        setDenied(value);
        setResult(null);
    };

    const side = (
        <>
            {result != null && <p className="counts"><b>{result.total}</b> {denied ? "denied" : "waiting"}</p>}
            <Tabs options={LISTS} value={denied} onChange={changeList} />
        </>
    );

    return (
        <Window title="Usernames" side={side}>
            <p className="lead">Is this name okay to show in the game? Until it's accepted, everyone sees P and the ID.</p>
            {result == null && <p className="empty">Loading…</p>}
            {result != null && result.penguins.length === 0 && <p className="empty">{denied ? "No denied names." : "No names left to check."}</p>}

            <ul className="name-tags">
                {(result?.penguins ?? []).map((penguin) => (
                    <li key={penguin.id}>
                        <StandingPenguin penguin={penguin} size={148} />
                        <a href={"/admin/players/" + penguin.id}>{penguin.username}</a>
                        <p title={formatDate(penguin.created_at)}>P{penguin.id}, signed up {timeAgo(penguin.created_at)}</p>
                        <p className="same">{penguin.same_ip > 0 && `${penguin.same_ip} other ${penguin.same_ip === 1 ? "penguin" : "penguins"} on this IP`}</p>
                        <div className="buttons">
                            <button className="button gold" onClick={() => review(penguin, "accept", "accepted")}>Accept</button>
                            {!denied && <button className="button orange" onClick={() => review(penguin, "deny", "denied")}>Deny</button>}
                        </div>
                    </li>
                ))}
            </ul>
        </Window>
    );
}
