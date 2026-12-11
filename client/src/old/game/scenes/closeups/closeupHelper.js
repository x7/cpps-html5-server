export function turnCloseupPage(page, prefix, step, count) {
    const current = Number(page.frame.name.slice(prefix.length));
    const target = Math.min(Math.max(current + step, 1), count);

    page.setFrame(`${prefix}${target}`);
}
