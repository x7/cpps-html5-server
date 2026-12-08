const PIC_FRAME_TIME = 1000 / 12;

export function addNewspaperDots(scene, button, line, pic, positions, pics) {
    const points = [positions[0]];
    let current = 1;
    moveDotButton(button, positions[current]);

    button.on("pointerover", () => {
        points.push(positions[current]);
        drawDotLine(line, points);
        current++;

        if(current >= positions.length) {
            button.disableInteractive();
            playDotPic(scene, pic, pics);
            return;
        }

        moveDotButton(button, positions[current]);
    });
}

function moveDotButton(button, pos) {
    button.setPosition(pos.x, pos.y);
}

function drawDotLine(line, points) {
    line.clear();
    line.lineStyle(10, 0x220000, 0.5);
    line.beginPath();
    line.moveTo(points[0].x, points[0].y);

    for(const point of points.slice(1)) {
        line.lineTo(point.x, point.y);
    }

    line.strokePath();
}

function playDotPic(scene, pic, pics) {
    let idx = 0;

    scene.time.addEvent({
        delay: PIC_FRAME_TIME,
        repeat: pics.length - 2,
        callback: () => {
            idx++;
            pic.setFrame(pics[idx].frame);
            pic.setPosition(pics[idx].x, pics[idx].y);
        }
    });
}
