import { useCallback, useEffect, useState } from "react";
import { request, getWorld, setWorld } from "./api.js";
import Login from "./pages/Login.jsx";
import Players from "./pages/Players.jsx";
import PlayerPage from "./pages/PlayerPage.jsx";
import Online from "./pages/Online.jsx";
import Servers from "./pages/Servers.jsx";
import Chat from "./pages/Chat.jsx";
import Log from "./pages/Log.jsx";
import Usernames from "./pages/Usernames.jsx";
import Staff from "./pages/Staff.jsx";
import Account from "./pages/Account.jsx";
import { Badge } from "./components/Art.jsx";

const PAGES = [
    { key: "players", label: "Players", component: Players, world: true },
    { key: "online", label: "Online", component: Online, world: true },
    { key: "servers", label: "Servers", component: Servers, world: true },
    { key: "usernames", label: "Usernames", component: Usernames, world: true },
    { key: "chat", label: "Chat", component: Chat, world: true },
    { key: "log", label: "Log", component: Log, world: true },
    { key: "staff", label: "Staff", component: Staff, adminOnly: true },
    { key: "account", label: "Account", component: Account }
];

const WORLDS = [
    { key: "modern", label: "Modern" },
    { key: "old", label: "Old" }
];

function readRoute() {
    const parts = window.location.pathname.replace(/^\/admin\/?/, "").split("/");

    return { page: parts[0] || "players", id: parts[1] == null || parts[1] === "" ? null : Number(parts[1]) };
}

function isPanelLink(event) {
    const link = event.target.closest("a");
    if(link == null || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
        return null;
    }

    const href = link.getAttribute("href");
    if(href == null || !href.startsWith("/admin")) {
        return null;
    }

    return href;
}

export default function App() {
    const [moderator, setModerator] = useState(undefined);
    const [route, setRoute] = useState(readRoute());
    const [toast, setToast] = useState(null);
    const [world, setWorldState] = useState(getWorld());

    useEffect(() => {
        request("GET", "/me").then(setModerator).catch(() => setModerator(null));

        const signOut = () => setModerator(null);
        const changeRoute = () => {
            setRoute(readRoute());
            window.scrollTo(0, 0);
        };
        const followLink = (event) => {
            const href = isPanelLink(event);
            if(href == null) {
                return;
            }

            event.preventDefault();
            window.history.pushState(null, "", href);
            changeRoute();
        };
        window.addEventListener("moderation-signed-out", signOut);
        window.addEventListener("popstate", changeRoute);
        document.addEventListener("click", followLink);

        return () => {
            window.removeEventListener("moderation-signed-out", signOut);
            window.removeEventListener("popstate", changeRoute);
            document.removeEventListener("click", followLink);
        };
    }, []);

    const notify = useCallback((text, kind) => {
        setToast({ text: text, kind: kind, id: Date.now() });
    }, []);

    useEffect(() => {
        if(toast == null) {
            return;
        }

        const timer = setTimeout(() => setToast(null), 3500);

        return () => clearTimeout(timer);
    }, [toast]);

    if(moderator === undefined) {
        return <div className="boot">Checking your session…</div>;
    }

    if(moderator === null) {
        return <Login onSignedIn={setModerator} />;
    }

    const logout = async () => {
        await request("POST", "/logout").catch(() => null);
        setModerator(null);
    };

    const changeWorld = (value) => {
        setWorld(value);
        setWorldState(value);
    };

    const pages = PAGES.filter((page) => !page.adminOnly || moderator.role === "admin");
    const page = pages.find((entry) => entry.key === route.page) ?? pages[0];
    const Page = page.key === "players" && route.id != null ? PlayerPage : page.component;

    return (
        <div className="shell">
            <header className="topbar">
                <div className="topbar-inner">
                    <a className="brand" href="/admin/players">
                        <Badge size={46} />
                        <div>
                            <span className="brand-name">Fruity Penguin</span>
                            <span className="brand-sub">Moderator HQ</span>
                        </div>
                    </a>

                    <nav>
                        {pages.map((entry) => (
                            <a key={entry.key} className={entry.key === page.key ? "tab active" : "tab"} href={"/admin/" + entry.key}>
                                {entry.label}
                            </a>
                        ))}
                    </nav>

                    <div className="me">
                        {page.world && (
                            <div className="world-switch" role="group" aria-label="Game world">
                                {WORLDS.map((entry) => (
                                    <button key={entry.key} className={entry.key === world ? "world-opt on" : "world-opt"} onClick={() => changeWorld(entry.key)}>
                                        {entry.label}
                                    </button>
                                ))}
                            </div>
                        )}
                        <span className="me-name">{moderator.username}</span>
                        <span className={"role role-" + moderator.role}>{moderator.role}</span>
                        <button className="signout" onClick={logout}>Sign out</button>
                    </div>
                </div>
            </header>

            <main className="content">
                <Page key={page.key + route.id + world} id={route.id} moderator={moderator} notify={notify} />
            </main>

            {toast != null && <div key={toast.id} className={"toast toast-" + toast.kind}>{toast.text}</div>}
        </div>
    );
}
