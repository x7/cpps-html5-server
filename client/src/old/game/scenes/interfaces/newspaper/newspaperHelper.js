import { getSceneManager } from '../../../../main.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { displayError } from '../../error/errorHelper.js';
import { SCENE_NEWS_FORM } from '../../sceneNames.js';

const DOTS = [
    { x: 1224, y: 706 },
    { x: 1147, y: 701 },
    { x: 1066, y: 660 },
    { x: 1014, y: 600 },
    { x: 1007, y: 535 },
    { x: 1087, y: 503 },
    { x: 1083, y: 419 },
    { x: 1131, y: 367 },
    { x: 1158, y: 307 },
    { x: 1152, y: 236 },
    { x: 1211, y: 202 },
    { x: 1278, y: 242 },
    { x: 1250, y: 310 },
    { x: 1289, y: 416 },
    { x: 1314, y: 472 },
    { x: 1343, y: 549 },
    { x: 1374, y: 603 },
    { x: 1298, y: 650 }
];

const PICTURE_FRAMES = 16;
const PICTURE_FRAME_RATE = 12;

export function openNewsForm(kind) {
    getSceneManager().launch(SCENE_NEWS_FORM, { kind, session: ClientPenguin.getClient().getSession(), displayError });
}

export function setupDotToDot(scene, dotButton, line, picture) {
    const joinedDots = [DOTS[0]];
    dotButton.setPosition(DOTS[1].x, DOTS[1].y);

    dotButton.on("pointerover", () => {
        joinedDots.push(DOTS[joinedDots.length]);
        drawLine(line, joinedDots);

        const nextDot = DOTS[joinedDots.length];
        if(nextDot == null) {
            dotButton.disableInteractive();
            revealPicture(scene, picture);
            return;
        }

        dotButton.setPosition(nextDot.x, nextDot.y);
    });
}

function drawLine(line, dots) {
    line.clear();
    line.lineStyle(10, 0x220000, 0.5);
    line.strokePoints(dots);
}

function revealPicture(scene, picture) {
    let frame = 1;

    scene.time.addEvent({
        delay: 1000 / PICTURE_FRAME_RATE,
        repeat: PICTURE_FRAMES - 2,
        callback: () => {
            frame++;
            picture.setPosition(768, 139);
            picture.setFrame(`newspaper/pageArtcomicsDotsPic${frame}`);
        }
    });
}
