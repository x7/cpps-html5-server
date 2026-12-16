const MEASURE_SIZE = 2048;

const measureContext = document.createElement("canvas").getContext("2d");

function measureLine(line, fontSize) {
    const twipScale = fontSize * 20 / MEASURE_SIZE;
    const widths = [...line].map((letter) => Math.floor(measureContext.measureText(letter).width * twipScale));

    return widths.reduce((total, width) => total + width, 0) / 20;
}

function wrapParagraph(paragraph, fontSize, width) {
    const indent = paragraph.match(/^ */)[0];
    const lines = [];
    let line = indent;
    for(const word of paragraph.slice(indent.length).split(" ")) {
        const isStart = line.trim() === "";
        const longerLine = isStart ? line + word : `${line} ${word}`;
        if(isStart || measureLine(longerLine, fontSize) <= width) {
            line = longerLine;
            continue;
        }

        lines.push(line);
        line = word;
    }

    return [...lines, line];
}

export function wrapText(text, { font, size }, width) {
    measureContext.font = `${MEASURE_SIZE}px ${font}`;

    return text.split("\n").flatMap((paragraph) => wrapParagraph(paragraph, size, width));
}
