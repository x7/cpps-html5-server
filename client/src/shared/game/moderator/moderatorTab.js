let pending = null;

export function openModeratorTab(world) {
    pending = { tab: window.open("", "_blank"), world };
}

export function showModeratorTab(id) {
    if(pending?.tab == null) {
        return;
    }

    pending.tab.location.href = `${window.location.origin}/admin/players/${id}?world=${pending.world}`;
    pending = null;
}
