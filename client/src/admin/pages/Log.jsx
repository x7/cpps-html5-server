import { useEffect, useState } from "react";
import { request } from "../api.js";
import { LOG_ACTIONS, describeAction, getStaffName } from "../format.js";
import { usePages } from "../hooks/usePages.js";
import Dropdown from "../components/Dropdown.jsx";
import { Page } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import LogList from "../components/LogList.jsx";
import PagedList from "../components/PagedList.jsx";
import SearchBox from "../components/SearchBox.jsx";
import SideFilter from "../components/SideFilter.jsx";
import { Empty } from "../components/States.jsx";

const DATES = [
    { key: "", label: "Any date" },
    { key: "1", label: "Last 24 hours" },
    { key: "7", label: "Last 7 days" },
    { key: "30", label: "Last 30 days" }
];

const [, ...KINDS] = LOG_ACTIONS;
const ACTION_LIST = [
    { key: "", label: "Everything", icon: "rows" },
    ...KINDS.map((kind) => ({ ...kind, icon: describeAction(kind.key).icon }))
];

const NO_FILTERS = { action: "", staff: "", days: "", search: "" };

export default function Log() {
    const [filters, setFilters] = useState(NO_FILTERS);
    const [staff, setStaff] = useState([]);
    const log = usePages("/log", filters, 20);

    useEffect(() => {
        request("GET", "/log/staff").then(setStaff).catch(() => null);
    }, []);

    const applyFilters = (next) => {
        setFilters(next);
        log.goToNewest();
    };

    const change = (field) => (value) => applyFilters({ ...filters, [field]: value });
    const staffOptions = staff.map((name) => ({ key: name, label: getStaffName(name) }));
    const isFiltered = Object.values(filters).some((value) => value !== "");
    const clear = isFiltered && <button className="text-button" onClick={() => applyFilters(NO_FILTERS)}>Clear filters</button>;

    return (
        <Page
            className="log-page"
            title={filters.action === "" ? "Log" : ACTION_LIST.find((kind) => kind.key === filters.action).label}
            note="What staff and the chat filter have done"
            tools={log.page > 1 && <button className="button" onClick={() => log.changePage(1)}><Icon name="arrow-left" size={15} />Newest entries</button>}
            toolbar={(
                <>
                    <SearchBox label="Name or details" value={filters.search} onChange={change("search")} />
                    <Dropdown label="Staff" options={[{ key: "", label: "Any staff" }, ...staffOptions]} value={filters.staff} onChange={change("staff")} />
                    <Dropdown label="Date" options={DATES} value={filters.days} onChange={change("days")} />
                    {clear}
                </>
            )}
            side={<SideFilter title="Show" options={ACTION_LIST} value={filters.action} onChange={change("action")} />}
        >
            <PagedList list={log} word="Entries" empty={<Empty title={isFiltered ? "Nothing matches" : "Nothing has happened yet"} action={clear} />}>
                {(entries) => <LogList entries={entries} fresh={log.fresh} />}
            </PagedList>
        </Page>
    );
}
