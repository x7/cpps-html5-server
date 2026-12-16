import { useCallback, useEffect, useState } from "react";
import { request } from "../api.js";
import { formatDate, timeAgo } from "../format.js";
import { Penguin } from "../components/Art.jsx";
import { Chips } from "../components/Feed.jsx";
import PageHead from "../components/PageHead.jsx";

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

    const penguins = result?.penguins ?? [];
    const detail = result == null ? "Loading…" : `${result.total} ${denied ? "denied" : "waiting for approval"}`;

    return (
        <>
            <PageHead title="Usernames" detail={detail} />
            <Chips options={LISTS} value={denied} onChange={changeList} />

            {result != null && penguins.length === 0 && <div className="empty">{denied ? "No denied usernames." : "No usernames to check."}</div>}

            {penguins.length > 0 && (
                <table className="grid static username-list">
                    <thead>
                        <tr><th>Username</th><th>Shown as</th><th>Signed up</th><th /></tr>
                    </thead>
                    <tbody>
                        {penguins.map((penguin) => (
                            <tr key={penguin.id}>
                                <td>
                                    <a className="username-penguin" href={"/admin/players/" + penguin.id}>
                                        <Penguin penguin={penguin} size={48} />
                                        <span className="player-name">{penguin.username}</span>
                                    </a>
                                </td>
                                <td className="mono">P{penguin.id}</td>
                                <td title={formatDate(penguin.created_at)}>{timeAgo(penguin.created_at)}</td>
                                <td>
                                    <div className="username-actions">
                                        <button className="ghost" onClick={() => review(penguin, "accept", "accepted")}>Accept</button>
                                        {!denied && <button className="danger" onClick={() => review(penguin, "deny", "denied")}>Deny</button>}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
}
