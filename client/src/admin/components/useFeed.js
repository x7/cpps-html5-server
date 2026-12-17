import { useCallback, useEffect, useRef, useState } from "react";
import { request } from "../api.js";

const SMALLEST_PAGE = 60;

export function useFeed(path, filters, notify, refreshSeconds, paused = false) {
    const [entries, setEntries] = useState(null);
    const [hasMore, setHasMore] = useState(false);
    const [fresh, setFresh] = useState(new Set());
    const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value !== "")).toString();
    const shownQuery = useRef(null);

    const load = useCallback(() => {
        request("GET", `${path}?${query}`).then((rows) => {
            setEntries((current) => {
                if(current == null || shownQuery.current !== query) {
                    shownQuery.current = query;
                    setHasMore(rows.length >= SMALLEST_PAGE);
                    setFresh(new Set());

                    return rows;
                }

                return addNewRows(current, rows, setFresh);
            });
        }).catch((error) => notify(error.message, "bad"));
    }, [path, query, notify]);

    useEffect(() => {
        if(paused && shownQuery.current === query) {
            return;
        }

        const timer = setTimeout(load, 200);
        const refresh = paused ? null : setInterval(load, refreshSeconds * 1000);

        return () => {
            clearTimeout(timer);
            clearInterval(refresh);
        };
    }, [load, refreshSeconds, paused, query]);

    const loadMore = async () => {
        const last = entries[entries.length - 1];
        const older = await request("GET", `${path}?${query}&before=${last.id}`);
        setEntries([...entries, ...older]);
        setHasMore(older.length >= SMALLEST_PAGE);
    };

    return { entries: entries, hasMore: hasMore, loadMore: loadMore, fresh: fresh };
}

function addNewRows(current, rows, setFresh) {
    const newest = current.length > 0 ? current[0].id : 0;
    const added = rows.filter((row) => row.id > newest);
    if(added.length === 0) {
        return current;
    }

    setFresh(new Set(added.map((row) => row.id)));

    return [...added, ...current];
}
