const THEME_KEY = "admin-theme";

export function getTheme() {
    return localStorage.getItem(THEME_KEY) ?? "light dark";
}

export function applyTheme() {
    document.documentElement.style.colorScheme = getTheme();
}

export function saveTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
    applyTheme();
}
