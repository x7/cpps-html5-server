import { useCallback, useEffect, useRef, useState } from "react";
import { request } from "../api.js";

export function useFeed(path, filters, notify, refreshSeconds) {
    const [entries, setEntries] = useState(null);
    const [hasMore, setHasMore] = useState(false);
    const [fresh, setFresh] = useState(new Set());
    const query = new URLSearchParams(filters).toString();
    const shownQuery = useRef(null);

    const load = useCallback(() => {
        request("GET", `${path}?${query}`).then((rows) => {
            setEntries((current) => {
                if(current == null || shownQuery.current !== query) {
                    shownQuery.current = query;
                    setHasMore(rows.length > 0);
                    setFresh(new Set());

                    return rows;
                }

                return addNewRows(current, rows, setFresh);
            });
        }).catch((error) => notify(error.message, "bad"));
    }, [path, query, notify]);

    useEffect(() => {
        const timer = setTimeout(load, 200);
        const refresh = setInterval(load, refreshSeconds * 1000);

        return () => {
            clearTimeout(timer);
            clearInterval(refresh);
        };
    }, [load, refreshSeconds]);

    const loadMore = async () => {
        const last = entries[entries.length - 1];
        const older = await request("GET", `${path}?${query}&before=${last.id}`);
        setEntries([...entries, ...older]);
        setHasMore(older.length > 0);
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

export function Chips({ options, value, onChange }) {
    return (
        <div className="chips">
            {options.map((option) => (
                <button key={option.key} className={value === option.key ? "chip on" : "chip"} onClick={() => onChange(option.key)}>{option.label}</button>
            ))}
        </div>
    );
}
