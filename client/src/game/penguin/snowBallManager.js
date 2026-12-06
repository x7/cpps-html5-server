import { PENGUIN_THROW_SNOWBALL_BOTTOM_LEFT, PENGUIN_THROW_SNOWBALL_BOTTOM_RIGHT, PENGUIN_THROW_SNOWBALL_TOP_LEFT, PENGUIN_THROW_SNOWBALL_TOP_RIGHT } from "../../animations/animationKeys";

const DEFAULT_SNOWBALL_STYLE = {
    texture: "snowball",
    shadow: "engine/snowballShadow",
    ball: "engine/snowball0001",
    landed: "engine/snowball0002"
};

export default class snowBallManager {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;
        this.snowballs = [];
        this.thrown = 0;
        this.frameRate = 1000 / 24;
        this.ballWaitFrames = 20;
        this.ballSpeed = 30;
        this.ballStartHeight = -60;
        this.ballTopHeight = -260;
        this.maxSnowballs = 5;
        this.landedTime = 5000;
    }

    getThrowAnimation(targetX, targetY) {
        const goingRight = targetX > this.penguin.getX();
        const goingDown = targetY > this.penguin.getY();

        if(goingDown && !goingRight) {
            return PENGUIN_THROW_SNOWBALL_BOTTOM_LEFT;
        }

        if(goingDown && goingRight) {
            return PENGUIN_THROW_SNOWBALL_BOTTOM_RIGHT;
        }

        if(!goingRight) {
            return PENGUIN_THROW_SNOWBALL_TOP_LEFT;
        }

        return PENGUIN_THROW_SNOWBALL_TOP_RIGHT;
    }

    throwSnowball(targetX, targetY) {
        // we cap the limit at 5 and remove the oldest one in the array to prevent lag ;v
        if(this.snowballs.length >= this.maxSnowballs) {
            this.removeSnowball(this.snowballs[0]);
        }

        const snowball = this.createSnowball();
        this.snowballs.push(snowball);
        this.flySnowball(snowball, targetX, targetY);
    }

    getStyle() {
        return this.scene.snowballStyle ?? DEFAULT_SNOWBALL_STYLE;
    }

    createSnowball() {
        const style = this.getStyle();
        const shadow = this.scene.add.image(0, 0, style.texture, style.shadow);
        const ball = this.scene.add.sprite(0, this.ballStartHeight, style.texture, style.ball);

        if(style.flyAnimation != null) {
            ball.setOrigin(...style.flyOrigin);
            ball.play(style.flyAnimation);
        }

        const container = this.scene.add.container(this.penguin.getX(), this.penguin.getY(), [shadow, ball]);
        container.setDepth(Math.floor(this.penguin.getY() / 2) * 1000 + 801 + this.thrown);
        this.thrown = (this.thrown + 1) % 99;
        container.visible = false;

        return { container: container, shadow: shadow, ball: ball, timer: null };
    }

    flySnowball(snowball, targetX, targetY) {
        const startX = snowball.container.x;
        const startY = snowball.container.y;
        const distance = Math.hypot(targetX - startX, targetY - startY);
        const flightFrames = Math.max(distance / this.ballSpeed, 1);

        snowball.timer = this.scene.tweens.addCounter({
            from: 0,
            to: 1,
            delay: this.ballWaitFrames * this.frameRate,
            duration: flightFrames * this.frameRate,
            onStart: () => {
                snowball.container.visible = true;
            },
            onUpdate: (tween) => {
                const progress = tween.getValue();
                snowball.container.x = startX + (targetX - startX) * progress;
                snowball.container.y = startY + (targetY - startY) * progress;
                snowball.ball.y = this.getBallHeight(progress);
            },
            onComplete: () => {
                this.landSnowball(snowball, targetX, targetY);
            }
        });
    }

    getBallHeight(progress) {
        if(progress < 0.5) {
            const up = progress * 2;
            return this.ballStartHeight + (this.ballTopHeight - this.ballStartHeight) * up * (2 - up);
        }

        const down = (progress - 0.5) * 2;
        return this.ballTopHeight - this.ballTopHeight * down * down;
    }

    landSnowball(snowball, x, y) {
        snowball.container.setPosition(x, y);
        snowball.shadow.visible = false;
        snowball.ball.y = 0;
        this.showLanded(snowball.ball);

        snowball.timer = this.scene.time.delayedCall(this.landedTime, () => {
            this.removeSnowball(snowball);
        });

        this.scene.events.emit("snowball-land", this, snowball, x, y);
    }

    showLanded(ball) {
        const style = this.getStyle();
        if(style.landAnimation == null) {
            ball.setFrame(style.landed);
            return;
        }

        ball.setOrigin(...style.landOrigin);
        ball.play(style.landAnimation);
    }

    removeSnowball(snowball) {
        snowball.timer.remove();
        snowball.container.destroy();
        this.snowballs = this.snowballs.filter((other) => other != snowball);
    }
}