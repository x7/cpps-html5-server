import { useState } from "react";
import { request } from "../api.js";
import { notify } from "../notify.js";
import { useReload } from "./useReload.js";

const SMALLEST_PAGE = 60;

export function useFeed(path, filters, seconds, paused = false) {
    const [feed, setFeed] = useState({ address: null, entries: null, hasMore: false, fresh: new Set() });
    const used = Object.entries(filters).filter(([, value]) => value !== "");
    const address = `${path}?${new URLSearchParams(used)}`;

    const load = async () => {
        const rows = await request("GET", address);

        return () => setFeed((current) => current.address === address ? mergeRows(current, rows) : startFeed(address, rows));
    };
    const failed = useReload(load, address, seconds, !paused || feed.address !== address);

    const loadMore = async () => {
        const last = feed.entries[feed.entries.length - 1];
        try {
            const older = await request("GET", `${address}&before=${last.id}`);
            setFeed((current) => ({ ...current, entries: [...current.entries, ...older], hasMore: older.length >= SMALLEST_PAGE }));
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    return { entries: feed.entries, hasMore: feed.hasMore, fresh: feed.fresh, isCurrent: feed.address === address, loadMore: loadMore, failed: failed };
}

function startFeed(address, rows) {
    return { address: address, entries: rows, hasMore: rows.length >= SMALLEST_PAGE, fresh: new Set() };
}

function mergeRows(feed, rows) {
    const newest = feed.entries.length > 0 ? feed.entries[0].id : 0;
    const oldest = rows.length > 0 ? rows[rows.length - 1].id : 0;
    const added = rows.filter((row) => row.id > newest).map((row) => row.id);
    const older = rows.length >= SMALLEST_PAGE ? feed.entries.filter((entry) => entry.id < oldest) : [];

    return { ...feed, entries: [...rows, ...older], fresh: added.length > 0 ? new Set(added) : feed.fresh };
}
