import { useEffect, useState } from "react";

export function useSending() {
    const [, setVersion] = useState(0);

    useEffect(() => {
        const update = () => setVersion((version) => version + 1);
        window.addEventListener("moderation-waiting", update);

        return () => window.removeEventListener("moderation-waiting", update);
    }, []);
}
