export const BAN_REASONS = [
    { key: "inappropriate_words", label: "Inappropriate words" },
    { key: "bullying", label: "Bullying" },
    { key: "personal_info", label: "Personal info" },
    { key: "cheating", label: "Cheating" }
];

export const BAN_LENGTHS = [
    { label: "1 hour", hours: 1 },
    { label: "24 hours", hours: 24 },
    { label: "3 days", hours: 72 },
    { label: "7 days", hours: 168 },
    { label: "30 days", hours: 720 },
    { label: "Permanent", hours: null }
];

export function readableDetails(details) {
    let text = details;
    for(const reason of BAN_REASONS) {
        text = text.replaceAll(reason.key, reason.label.toLowerCase());
    }

    return text;
}

export function timeAgo(iso) {
    const seconds = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
    if(seconds < 60) {
        return "just now";
    }

    const units = [["d", 86400], ["h", 3600], ["m", 60]];
    for(const [unit, size] of units) {
        if(seconds >= size) {
            return `${Math.floor(seconds / size)}${unit} ago`;
        }
    }

    return "just now";
}

export function formatDate(iso) {
    return new Date(iso).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export function formatDay(iso) {
    return new Date(iso).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
}

export function getBanTimeLeft(ban) {
    if(ban.expires_at == null) {
        return "Banned for good";
    }

    const hours = (new Date(ban.expires_at).getTime() - Date.now()) / 3600000;
    if(hours < 1) {
        return `${Math.max(1, Math.round(hours * 60))}m left`;
    }

    if(hours < 48) {
        return `${Math.round(hours)}h left`;
    }

    return `${Math.round(hours / 24)}d left`;
}

export const REPORT_REASONS = [
    "Swearing",
    "Sexual language",
    "Racial words",
    "Phone or street address",
    "Email address",
    "Real name",
    "Name calling",
    "Bad penguin name"
];

export const CHAT_STATUS = {
    sent: "Sent",
    blocked: "Blocked",
    warned: "Warned",
    banned: "Auto ban"
};

export const LOG_ACTIONS = [
    { key: "", label: "Any action" },
    { key: "ban", label: "Bans" },
    { key: "unban", label: "Unbans" },
    { key: "kick", label: "Kicks" },
    { key: "accept username", label: "Names accepted" },
    { key: "deny username", label: "Names denied" },
    { key: "change username", label: "Names changed" },
    { key: "reset warnings", label: "Warnings" },
    { key: "handle report", label: "Reports handled" },
    { key: "verify email", label: "Emails verified" },
    { key: "set stripes", label: "Stripes" },
    { key: "set coins", label: "Coins" },
    { key: "give item", label: "Items given" },
    { key: "remove item", label: "Items removed" },
    { key: "login", label: "Sign ins" },
    { key: "add moderator", label: "Staff" }
];

const ACTION_ICONS = {
    "ban": "padlock", "unban": "key", "kick": "whistle", "reset warnings": "megaphone",
    "handle report": "certificate", "accept username": "pencil", "deny username": "pencil", "change username": "pencil",
    "verify email": "mail", "set stripes": "stripes", "set coins": "coin", "give item": "shirt", "remove item": "shirt",
    "login": "online", "add moderator": "badge", "change password": "padlock"
};

const GOOD_ACTIONS = ["unban", "accept username", "verify email", "give item"];
const BAD_ACTIONS = ["ban", "deny username", "remove item"];

export function getActionIcon(action) {
    return ACTION_ICONS[action] ?? "certificate";
}

export function getActionTone(action) {
    if(BAD_ACTIONS.includes(action)) {
        return "bad";
    }

    return GOOD_ACTIONS.includes(action) ? "good" : "";
}

export function clock(iso) {
    return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function dayLabel(iso) {
    const day = new Date(iso);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if(day.toDateString() === today.toDateString()) {
        return "Today";
    }

    if(day.toDateString() === yesterday.toDateString()) {
        return "Yesterday";
    }

    return day.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
}

export function groupByDay(entries) {
    const groups = [];
    for(const entry of entries) {
        const label = dayLabel(entry.created_at);
        if(groups.length === 0 || groups[groups.length - 1].label !== label) {
            groups.push({ label: label, entries: [] });
        }

        groups[groups.length - 1].entries.push(entry);
    }

    return groups;
}
