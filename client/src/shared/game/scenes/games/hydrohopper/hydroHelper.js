const measureContext = document.createElement("canvas").getContext("2d");

function wrapParagraph(paragraph, width) {
    const lines = [];
    let line = "";
    for(const word of paragraph.split(" ")) {
        const longerLine = line === "" ? word : `${line} ${word}`;
        if(line === "" || measureContext.measureText(longerLine).width <= width) {
            line = longerLine;
            continue;
        }

        lines.push(line);
        line = word;
    }

    return [...lines, line];
}

export function wrapText(text, { font, size }, width) {
    measureContext.font = `${size}px ${font}`;

    return text.split("\n").flatMap((paragraph) => wrapParagraph(paragraph, width));
}
