import { useState } from "react";
import { request } from "../api.js";
import { useReload } from "./useReload.js";

const SERVER_LIMIT = 60;

async function loadWeek(staff) {
    const entries = [];
    let rows = [];
    do {
        const before = rows.length > 0 ? { before: rows[rows.length - 1].id } : {};
        rows = await request("GET", "/log?" + new URLSearchParams({ staff: staff, days: 7, ...before }));
        entries.push(...rows);
    } while(rows.length >= SERVER_LIMIT);

    return entries;
}

export function useWeek(staff) {
    const [entries, setEntries] = useState(null);

    const load = async () => {
        const week = await loadWeek(staff);

        return () => setEntries(week);
    };
    useReload(load, "week " + staff, 60);

    return entries;
}
