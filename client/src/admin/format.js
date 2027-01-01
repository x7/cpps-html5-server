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

export function getLengthText(length) {
    return length.hours == null ? "for good" : `for ${length.label}`;
}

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
    return new Date(iso).toLocaleString([], { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
}

export function formatDay(iso) {
    return new Date(iso).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
}

export function getBanReason(ban) {
    return BAN_REASONS.find((reason) => reason.key === ban.reason)?.label ?? ban.reason;
}

export function getBanTimeLeft(ban) {
    if(ban.expires_at == null) {
        return "for good";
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

export function isNameReport(report) {
    return REPORT_REASONS[report.reason] === "Bad penguin name";
}

const PERSONAL_REPORTS = ["Phone or street address", "Email address", "Real name"];

export function suggestBanReason(report) {
    const { reason } = report.reasons.find((entry) => !isNameReport(entry)) ?? report;
    const reported = REPORT_REASONS[reason];
    if(reported === "Name calling") {
        return "bullying";
    }

    return PERSONAL_REPORTS.includes(reported) ? "personal_info" : "inappropriate_words";
}

export const CHAT_STATUS = {
    sent: "Sent",
    blocked: "Blocked",
    warned: "Warned",
    banned: "Auto ban",
    muted: "Muted"
};

export const LOG_ACTIONS = [
    { key: "", label: "Any action" },
    { key: "ban", label: "Bans" },
    { key: "unban", label: "Unbans" },
    { key: "kick", label: "Kicks" },
    { key: "flag", label: "Cheat flags" },
    { key: "warn", label: "Warnings" },
    { key: "mute", label: "Mutes" },
    { key: "unmute", label: "Unmutes" },
    { key: "accept username", label: "Names accepted" },
    { key: "deny username", label: "Names denied" },
    { key: "change username", label: "Names changed" },
    { key: "reset warnings", label: "Warnings reset" },
    { key: "handle report", label: "Reports handled" },
    { key: "read submission", label: "Newspaper mail read" },
    { key: "verify email", label: "Emails verified" },
    { key: "set stripes", label: "Membership" },
    { key: "set coins", label: "Coins" },
    { key: "give item", label: "Items given" },
    { key: "remove item", label: "Items removed" },
    { key: "add post", label: "Blog posts" },
    { key: "hide pin", label: "Pins hidden" },
    { key: "add code", label: "Codes added" },
    { key: "login", label: "Sign ins" },
    { key: "staff", label: "Staff" }
];

const ACTIONS = {
    "ban": { done: "Banned", icon: "prohibit", tone: "bad", text: "banned" },
    "unban": { done: "Ban lifted", icon: "lock-key-open", tone: "good", text: "lifted the ban on" },
    "kick": { done: "Kicked", icon: "boot", tone: "bad", text: "kicked" },
    "flag": { done: "Flagged", icon: "flag", tone: "bad", text: "flagged" },
    "warn": { done: "Warned", icon: "warning", tone: "bad", text: "warned" },
    "mute": { done: "Muted", icon: "chat-slash", tone: "bad", text: "muted" },
    "unmute": { done: "Unmuted", icon: "check", tone: "good", text: "unmuted" },
    "reset warnings": { done: "Warnings reset", icon: "warning", text: "reset the warnings of" },
    "handle report": { done: "Report handled", icon: "flag", text: "handled a report on" },
    "read submission": { done: "Newspaper mail read", icon: "envelope-simple", text: "read the newspaper mail of" },
    "accept username": { done: "Name accepted", icon: "check", tone: "good", text: "accepted the name" },
    "deny username": { done: "Name denied", icon: "x", tone: "bad", text: "denied the name" },
    "change username": { done: "Name changed", icon: "identification-card", text: "changed their name to" },
    "verify email": { done: "Email verified", icon: "envelope-simple", tone: "good", text: "verified the email of" },
    "set stripes": { done: "Membership changed", icon: "star", text: "changed the membership of" },
    "set coins": { done: "Coins changed", icon: "coins", text: "set the coins of" },
    "give item": { done: "Item given", icon: "gift", tone: "good", text: "gave an item to" },
    "remove item": { done: "Item removed", icon: "t-shirt", tone: "bad", text: "took an item from" },
    "add post": { icon: "pencil-simple", tone: "good", text: "posted", isStaff: true },
    "edit post": { icon: "pencil-simple", text: "edited the post", isStaff: true },
    "hide pin": { icon: "gift", tone: "good", text: "hid the", isStaff: true },
    "edit pin": { icon: "pencil-simple", text: "edited the", isStaff: true },
    "delete pin": { icon: "x", tone: "bad", text: "removed the", isStaff: true },
    "add code": { icon: "key", tone: "good", text: "added the code", isStaff: true },
    "edit code": { icon: "pencil-simple", text: "edited the code", isStaff: true },
    "delete code": { icon: "x", tone: "bad", text: "deleted the code", isStaff: true },
    "delete post": { icon: "x", tone: "bad", text: "deleted the post", isStaff: true },
    "login": { icon: "sign-in", text: "signed in" },
    "staff": { icon: "user-plus" },
    "add moderator": { icon: "user-plus", tone: "good", text: "added", after: "to staff", isStaff: true },
    "remove moderator": { icon: "user-minus", tone: "bad", text: "removed", after: "from staff", isStaff: true },
    "change role": { icon: "identification-card", text: "changed the role of", isStaff: true },
    "reset password": { icon: "key", text: "reset the password of", isStaff: true },
    "change password": { icon: "key", text: "changed their password" }
};

const SUBMISSION_KINDS = {
    "question": "Question for Aunt Arctic",
    "joke": "Joke",
    "riddle": "Riddle",
    "joke_or_riddle": "Joke or riddle",
    "poem": "Poem",
    "tip": "Tip of the week",
    "review": "Review",
    "comic": "Comic",
    "puzzle": "Slide puzzle"
};

export function getSubmissionKind(kind) {
    return SUBMISSION_KINDS[kind] ?? "Message";
}

export function describeAction(action) {
    return ACTIONS[action] ?? { done: action, icon: "pencil-simple", text: action };
}

const OUTCOMES = {
    "ban": "banned",
    "mute": "muted",
    "kick": "kicked",
    "warn": "warned",
    "deny username": "name denied"
};

function describeOutcome({ action, details }) {
    const word = OUTCOMES[action];
    if(action !== "ban" && action !== "mute") {
        return word;
    }

    const [length] = details.split(",");
    if(length === "permanent") {
        return `${word} for good`;
    }

    return `${word} for ${BAN_LENGTHS.find((entry) => `${entry.hours} hours` === length)?.label ?? length}`;
}

export function getOutcome(report) {
    const words = [...new Set(report.outcomes.map(describeOutcome).reverse())];
    if(words.length === 0) {
        return "No action taken";
    }

    const text = words.join(", ");

    return text[0].toUpperCase() + text.slice(1);
}

export function getServerName(server) {
    return server || "Server not saved";
}

export function getStaffName(name) {
    return name === "server" ? "Auto filter" : name;
}

export function clock(iso) {
    return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function countOf(amount, word) {
    return `${amount.toLocaleString()} ${amount === 1 ? word : word + "s"}`;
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
