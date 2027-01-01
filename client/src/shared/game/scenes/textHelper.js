export function fitTextHeight(text, maxHeight, minSize = 20) {
    let size = parseInt(text.style.fontSize);
    while(text.height > maxHeight && size > minSize) {
        size--;
        text.setFontSize(size);
    }
}
