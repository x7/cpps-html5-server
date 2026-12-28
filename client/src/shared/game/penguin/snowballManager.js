import { getRoomDepth } from "../roomDepth.js";
const SNOWBALL_DEPTH = 801;
const FRAME_TIME = 1000 / 24;
const BALL_SPEED = 30;
const START_HEIGHT = -60;
const TOP_HEIGHT = -260;
const MAX_SNOWBALLS = 5;
const LANDED_TIME = 5000;

export class SnowballManager {
    constructor(scene, penguin, style) {
        this.scene = scene;
        this.penguin = penguin;
        this.style = style;
        this.snowballs = [];
        this.thrown = 0;
    }

    throwSnowball(x, y) {
        if(this.snowballs.length >= MAX_SNOWBALLS) {
            this.removeSnowball(this.snowballs[0]);
        }

        const snowball = this.createSnowball();
        this.snowballs.push(snowball);
        this.flySnowball(snowball, x, y);
    }

    createSnowball() {
        const style = this.scene.snowballStyle ?? this.style;
        const shadow = this.scene.add.image(0, 0, style.texture, style.shadow);
        const ball = this.scene.add.sprite(0, START_HEIGHT, style.texture, style.ball);
        if(style.flyAnimation != null) {
            ball.setOrigin(style.flyOrigin.x, style.flyOrigin.y);
            ball.play(style.flyAnimation);
        }

        const container = this.scene.add.container(this.penguin.getX(), this.penguin.getY(), [shadow, ball]);
        container.setDepth(getRoomDepth(this.penguin.getY(), SNOWBALL_DEPTH + this.thrown));
        container.visible = false;
        this.thrown = (this.thrown + 1) % 99;

        return { container: container, shadow: shadow, ball: ball, style: style, timer: null };
    }

    flySnowball(snowball, x, y) {
        const startX = snowball.container.x;
        const startY = snowball.container.y;
        const distance = Math.hypot(x - startX, y - startY);
        const flightFrames = Math.max(distance / BALL_SPEED, 1);

        snowball.timer = this.scene.tweens.addCounter({
            from: 0,
            to: 1,
            delay: this.penguin.getThrowReleaseFrame() * FRAME_TIME,
            duration: flightFrames * FRAME_TIME,
            onStart: () => {
                snowball.container.visible = true;
            },
            onUpdate: (tween) => {
                const progress = tween.getValue();
                snowball.container.x = startX + (x - startX) * progress;
                snowball.container.y = startY + (y - startY) * progress;
                snowball.ball.y = getBallHeight(progress);
            },
            onComplete: () => {
                this.landSnowball(snowball, x, y);
            }
        });
    }

    landSnowball(snowball, x, y) {
        snowball.container.setPosition(x, y);
        snowball.shadow.visible = false;
        snowball.ball.y = 0;
        showLanded(snowball.ball, snowball.style);

        snowball.timer = this.scene.time.delayedCall(LANDED_TIME, () => {
            this.removeSnowball(snowball);
        });

        this.scene.events.emit("snowball-land", this, snowball, x, y);
    }

    removeSnowball(snowball) {
        snowball.timer.remove();
        snowball.container.destroy();
        this.snowballs = this.snowballs.filter((other) => other !== snowball);
    }
}

export function hitClockTarget(clocktower, target, snowballManager, snowball, x, y) {
    const distanceX = (x - target.x) / target.radiusX;
    const distanceY = (y - target.y) / target.radiusY;
    if(distanceX * distanceX + distanceY * distanceY > 1) {
        return;
    }

    snowballManager.removeSnowball(snowball);
    if(!clocktower.anims.isPlaying) {
        clocktower.play(target.animation);
    }
}

function showLanded(ball, style) {
    if(style.landOrigin != null) {
        ball.setOrigin(style.landOrigin.x, style.landOrigin.y);
    }

    if(style.landAnimation != null) {
        ball.play(style.landAnimation);
        return;
    }

    ball.setFrame(style.landed);
}

function getBallHeight(progress) {
    if(progress < 0.5) {
        const rise = progress * 2;

        return START_HEIGHT + (TOP_HEIGHT - START_HEIGHT) * rise * (2 - rise);
    }

    const fall = (progress - 0.5) * 2;

    return TOP_HEIGHT - TOP_HEIGHT * fall * fall;
}
