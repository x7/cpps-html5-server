import { Mission8Room } from "../mission8Room.js";

const COOKIE_SPOTS = [
    [1015, 268], [957, 570], [1247, 434], [789, 382], [909, 811],
    [1259, 710], [770, 131], [1257, 144], [271, 825], [604, 689]
];

export class FloorCookiesRoom extends Mission8Room {
    create() {
        this.still = true;
        this.cookiesInJar = 0;

        // floorcookiesBackground
        this.add.image(0, 0, "floorcookiesBackground");

        // jar
        const jar = this.add.sprite(-19, 39, "jar/0001");

        const leftExit = this.addHitArea(0, 0, "leftExitHit", false);
        const rightExit = this.addHitArea(1380, 0, "rightExitHit", false);

        // All interactive events start here
        this.exitButton(leftExit, "left", () => this.game.goToRoom("coffee", -1110));
        this.exitButton(rightExit, "right", () => this.game.goToRoom("coffee", -1110));
        // All interactive events end here

        this.jar = jar;
        COOKIE_SPOTS.forEach(([x, y]) => this.addCookie(x, y));
    }

    enter() {
        super.enter();
        this.game.invOn = false;
    }

    addCookie(x, y) {
        const cookie = this.addContainer(x, y);
        const base = Math.floor(Math.random() * 3) + 1;
        const chips = Math.floor(Math.random() * 6) + 1;
        this.target = cookie;

        // cookie
        const cookieBase = this.add.sprite(-122, -121, `cookieBase/000${base}`);
        this.add.sprite(-106, -104, `cookieChips/000${chips}`);
        this.target = null;

        this.makeClickable(cookieBase);
        this.scene.input.setDraggable(cookieBase);
        cookieBase.on("dragstart", () => {
            this.playSound("getobject");
            this.container.bringToTop(cookie);
            cookie.setScale(1.5);
        });

        cookieBase.on("drag", (pointer) => {
            cookie.x = Math.min(Math.max(pointer.x, 184), 1336);
            cookie.y = Math.min(Math.max(pointer.y, 184), 776);
        });

        cookieBase.on("dragend", () => this.dropCookie(cookie));
    }

    dropCookie(cookie) {
        const { jar, state } = this;
        cookie.setScale(1);
        if(Math.hypot(cookie.x - 285, cookie.y - 288) >= 467) {
            return;
        }

        this.playSound("cookieDrop", 1, 50);
        cookie.destroy();
        this.cookiesInJar++;
        this.goto(jar, this.cookiesInJar + 1);
        if(this.cookiesInJar === COOKIE_SPOTS.length) {
            state.cookiesCollected = true;
            this.showMessage("coffee", "message10");
        }
    }
}
