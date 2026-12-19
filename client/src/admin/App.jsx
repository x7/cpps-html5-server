import { useCallback, useEffect, useState } from "react";
import { request, getWorld, setWorld } from "./api.js";
import Login from "./pages/Login.jsx";
import Players from "./pages/Players.jsx";
import PlayerPage from "./pages/PlayerPage.jsx";
import Servers from "./pages/Servers.jsx";
import Chat from "./pages/Chat.jsx";
import Log from "./pages/Log.jsx";
import Reports from "./pages/Reports.jsx";
import Usernames from "./pages/Usernames.jsx";
import Staff from "./pages/Staff.jsx";
import Account from "./pages/Account.jsx";
import TopBar from "./components/TopBar.jsx";

const PAGES = [
    { key: "players", label: "Players", icon: "penguins", component: Players },
    { key: "usernames", label: "Usernames", icon: "pencil", component: Usernames },
    { key: "chat", label: "Chat", icon: "chat", component: Chat },
    { key: "reports", label: "Reports", icon: "whistle", component: Reports },
    { key: "servers", label: "Servers", icon: "map", component: Servers },
    { key: "log", label: "Log", icon: "certificate", component: Log },
    { key: "staff", label: "Staff", icon: "badge", component: Staff, adminOnly: true }
];

const ACCOUNT_PAGE = { key: "account", component: Account };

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
        return <p className="page-note">Checking your session…</p>;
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
    const page = [...pages, ACCOUNT_PAGE].find((entry) => entry.key === route.page) ?? pages[0];
    const Page = page.key === "players" && route.id != null ? PlayerPage : page.component;

    return (
        <>
            <TopBar pages={pages} current={page.key} moderator={moderator} world={world} onWorld={changeWorld} onSignOut={logout} />

            <main className="content">
                <Page key={page.key + route.id + world} id={route.id} moderator={moderator} notify={notify} />
            </main>

            {toast != null && <div key={toast.id} className={"toast " + toast.kind} role="status">{toast.text}</div>}
        </>
    );
}
