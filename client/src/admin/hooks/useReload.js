import { useEffect, useRef, useState } from "react";
import { notify } from "../notify.js";

const TYPING_DELAY = 180;

export function useReload(load, address, seconds, enabled = true, runsHidden = false) {
    const started = useRef(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if(!enabled) {
            return;
        }

        let stopped = false;
        let failing = false;
        let isLate = false;
        const run = async () => {
            try {
                const save = await load();
                failing = false;
                if(!stopped) {
                    save();
                    setFailed(false);
                }
            } catch(error) {
                if(!stopped && !failing) {
                    notify(error.message, "bad");
                }

                failing = true;
                setFailed(!stopped);
            }
        };
        const first = setTimeout(run, started.current ? TYPING_DELAY : 0);
        started.current = true;

        const refresh = setInterval(() => {
            isLate = document.hidden && !runsHidden;
            if(!isLate) {
                run();
            }
        }, seconds * 1000);

        const catchUp = () => {
            if(isLate && !document.hidden) {
                isLate = false;
                run();
            }
        };
        document.addEventListener("visibilitychange", catchUp);
        window.addEventListener("moderation-changed", run);

        return () => {
            stopped = true;
            clearTimeout(first);
            clearInterval(refresh);
            document.removeEventListener("visibilitychange", catchUp);
            window.removeEventListener("moderation-changed", run);
        };
    }, [address, seconds, enabled, runsHidden]);

    return failed;
}
