import { useEffect, useState } from "react";
import { request } from "../api.js";
import { LOG_ACTIONS } from "../format.js";
import LogTable from "../components/LogTable.jsx";
import Select from "../components/Select.jsx";
import Window from "../components/Window.jsx";
import { useFeed } from "../components/useFeed.js";

const DATES = [
    { key: "", label: "Any date" },
    { key: "1", label: "Last 24 hours" },
    { key: "7", label: "Last 7 days" },
    { key: "30", label: "Last 30 days" }
];

export default function Log({ notify }) {
    const [filters, setFilters] = useState({ action: "", staff: "", days: "", target: "", search: "" });
    const [staff, setStaff] = useState([]);
    const feed = useFeed("/log", filters, notify, 20);

    useEffect(() => {
        request("GET", "/log/staff").then(setStaff).catch(() => null);
    }, []);

    const change = (field) => (value) => setFilters({ ...filters, [field]: value });
    const staffOptions = staff.map((name) => ({ key: name, label: name === "server" ? "Auto filter" : name }));

    return (
        <Window title="Action log">
            <div className="tools">
                <Select label="Action" options={LOG_ACTIONS} value={filters.action} onChange={change("action")} />
                <Select label="Staff" options={[{ key: "", label: "Any staff" }, ...staffOptions]} value={filters.staff} onChange={change("staff")} />
                <Select label="Date" options={DATES} value={filters.days} onChange={change("days")} />
                <input type="search" placeholder="Penguin" value={filters.target} onChange={(event) => change("target")(event.target.value)} />
                <span className="spacer" />
                <input type="search" placeholder="Search names and details" value={filters.search} onChange={(event) => change("search")(event.target.value)} />
            </div>

            <div className="sheet">
                {feed.entries != null && feed.entries.length === 0 && <p className="empty">Nothing in the log matches that.</p>}
                {feed.entries != null && feed.entries.length > 0 && <LogTable entries={feed.entries} fresh={feed.fresh} />}
                {feed.hasMore && <button className="more" onClick={feed.loadMore}>Load older entries</button>}
            </div>
        </Window>
    );
}
