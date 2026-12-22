export function readRoute() {
    const [page, id] = window.location.pathname.replace(/^\/admin\/?/, "").split("/");

    return { page: page || "island", id: id ? Number(id) : null, search: window.location.search };
}

function getScrollers() {
    return [...document.querySelectorAll(".screen, .sheet")];
}

export function scrollPage(top) {
    getScrollers().forEach((scroller) => scroller.scrollTo(0, top));
}

export function getPageScroll() {
    return Math.max(0, ...getScrollers().map((scroller) => scroller.scrollTop));
}

export function goTo(href) {
    window.history.pushState(null, "", href);
    window.dispatchEvent(new Event("popstate"));
    scrollPage(0);
}

export function getRoomLink(room) {
    return "/admin/chat?" + new URLSearchParams({ room: room });
}

function findPanelLink(event) {
    const link = event.target.closest("a");
    if(link == null || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
        return null;
    }

    return link.getAttribute("href")?.startsWith("/admin") ? link : null;
}

export function followLink(event) {
    const link = findPanelLink(event);
    if(link != null) {
        event.preventDefault();
        goTo(link.getAttribute("href"));
    }
}
