import { REPORT_REASONS } from "./format.js";
import { isWaiting } from "./later.js";

export function getHandlePath(id) {
    return `/reports/${id}/handle`;
}

export function isBeingHandled(report) {
    return report.ids.some((id) => isWaiting(getHandlePath(id)));
}

export function describeReasons(report) {
    return report.reasons.map(({ reason, total }) => total > 1 ? `${REPORT_REASONS[reason]} (${total})` : REPORT_REASONS[reason]).join(", ");
}
