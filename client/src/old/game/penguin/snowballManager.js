const FRAME_TIME = 1000 / 24;
const WAIT_FRAMES = 20;
const BALL_SPEED = 30;
const START_HEIGHT = -60;
const TOP_HEIGHT = -260;
const MAX_SNOWBALLS = 5;
const LANDED_TIME = 5000;

export default class SnowballManager {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;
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
        const shadow = this.scene.add.image(0, 0, "chat", "chat/ballShadow");
        const ball = this.scene.add.image(0, START_HEIGHT, "chat", "chat/ball");

        const container = this.scene.add.container(this.penguin.getX(), this.penguin.getY(), [shadow, ball]);
        container.setDepth(Math.floor(this.penguin.getY() / 2) * 1000 + 801 + this.thrown);
        container.visible = false;
        this.thrown = (this.thrown + 1) % 99;

        return { container: container, shadow: shadow, ball: ball, timer: null };
    }

    flySnowball(snowball, x, y) {
        const startX = snowball.container.x;
        const startY = snowball.container.y;
        const dist = Math.hypot(x - startX, y - startY);
        const frames = Math.max(dist / BALL_SPEED, 1);

        snowball.timer = this.scene.tweens.addCounter({
            from: 0,
            to: 1,
            delay: WAIT_FRAMES * FRAME_TIME,
            duration: frames * FRAME_TIME,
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
        snowball.ball.setPosition(0, 0);
        snowball.ball.setFrame("chat/ballLanded");
        snowball.ball.setOrigin(0.5, 6 / 18);

        snowball.timer = this.scene.time.delayedCall(LANDED_TIME, () => {
            this.removeSnowball(snowball);
        });

        this.scene.events.emit("snowball-land", this, snowball, x, y);
    }

    removeSnowball(snowball) {
        snowball.timer.remove();
        snowball.container.destroy();
        this.snowballs = this.snowballs.filter((other) => other != snowball);
    }
}

function getBallHeight(progress) {
    if(progress < 0.5) {
        const up = progress * 2;
        return START_HEIGHT + (TOP_HEIGHT - START_HEIGHT) * up * (2 - up);
    }

    const down = (progress - 0.5) * 2;
    return TOP_HEIGHT - TOP_HEIGHT * down * down;
}
