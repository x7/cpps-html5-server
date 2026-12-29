const OPEN_LOGIN = "openLogin";

export function reloadToLogin(data = {}) {
    sessionStorage.setItem(OPEN_LOGIN, JSON.stringify(data));
    window.location.reload();
}

export function takeLoginData() {
    const data = sessionStorage.getItem(OPEN_LOGIN);
    sessionStorage.removeItem(OPEN_LOGIN);

    return JSON.parse(data);
}
