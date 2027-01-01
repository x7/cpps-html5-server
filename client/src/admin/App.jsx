import { useEffect, useState } from "react";
import { request, getWorld, setWorld } from "./api.js";
import { sendAllNow } from "./later.js";
import { followLink, goTo, readRoute } from "./route.js";
import Header from "./components/Header.jsx";
import Notices from "./components/Notices.jsx";
import { Empty } from "./components/States.jsx";
import Blog from "./pages/Blog.jsx";
import Chat from "./pages/Chat.jsx";
import Codes from "./pages/Codes.jsx";
import Home from "./pages/Home.jsx";
import Log from "./pages/Log.jsx";
import Login from "./pages/Login.jsx";
import Newspaper from "./pages/Newspaper.jsx";
import Pins from "./pages/Pins.jsx";
import Players from "./pages/Players.jsx";
import Reports from "./pages/Reports.jsx";
import Staff from "./pages/Staff.jsx";
import Usernames from "./pages/Usernames.jsx";

const PAGES = [
    { key: "island", label: "Live", component: Home },
    { key: "reports", label: "Reports", component: Reports },
    { key: "usernames", label: "Names", component: Usernames },
    { key: "newspaper", label: "News", component: Newspaper },
    { key: "chat", label: "Chat", component: Chat },
    { key: "players", label: "Players", component: Players },
    { key: "log", label: "Log", component: Log },
    { key: "blog", label: "Blog", component: Blog, adminOnly: true },
    { key: "pins", label: "Pins", component: Pins, adminOnly: true },
    { key: "codes", label: "Codes", component: Codes, adminOnly: true },
    { key: "staff", label: "Staff", component: Staff, adminOnly: true }
];

export default function App() {
    const [moderator, setModerator] = useState(undefined);
    const [failed, setFailed] = useState(false);
    const [route, setRoute] = useState(readRoute);
    const [world, setWorldState] = useState(getWorld);

    useEffect(() => {
        request("GET", "/me").then(setModerator).catch(() => setFailed(true));

        const signOut = () => setModerator(null);
        const changeRoute = () => setRoute(readRoute());
        window.addEventListener("moderation-signed-out", signOut);
        window.addEventListener("popstate", changeRoute);
        document.addEventListener("click", followLink);

        return () => {
            window.removeEventListener("moderation-signed-out", signOut);
            window.removeEventListener("popstate", changeRoute);
            document.removeEventListener("click", followLink);
        };
    }, []);

    if(moderator === undefined) {
        return failed ? <Empty title="The server isn't answering" action={<button className="button" onClick={() => window.location.reload()}>Try again</button>}>You are still signed in if you were before.</Empty> : null;
    }

    if(moderator === null) {
        return <><Login onSignedIn={setModerator} /><Notices /></>;
    }

    const signOut = async () => {
        await sendAllNow();
        await request("POST", "/logout").catch(() => null);
        setModerator(null);
    };

    const changeWorld = (value) => {
        setWorld(value);
        setWorldState(value);
        if(route.id != null) {
            goTo("/admin/players");
        }
    };

    const pages = PAGES.filter((page) => !page.adminOnly || moderator.role === "admin");
    const page = pages.find((entry) => entry.key === route.page) ?? pages[0];
    const Page = page.component;

    return (
        <div className="app">
            <Header pages={pages} current={page.key} moderator={moderator} world={world} onWorld={changeWorld} onSignOut={signOut} />
            <main>
                <Page key={page.key + world + route.search} id={route.id} moderator={moderator} />
            </main>
            <Notices />
        </div>
    );
}
