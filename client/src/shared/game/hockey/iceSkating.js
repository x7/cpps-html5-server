import Phaser from "phaser";

const TOP_SPEED = 330;
const POWER = 340;
const GRIP = 2.5;

export class IceSkating {
    constructor(corners) {
        this.ice = new Phaser.Geom.Polygon(corners.map((corner) => corner.getCenter()));
    }

    move(penguin, walk, delta, walkSpeed) {
        const x = penguin.getX();
        const y = penguin.getY();
        const seconds = delta / 1000;
        const distance = Math.hypot(walk.x - x, walk.y - y);
        if(distance < 1) {
            return true;
        }

        const direction = { x: (walk.x - x) / distance, y: (walk.y - y) / distance };
        const onIce = this.ice.contains(x, y);
        const speed = onIce ? getSkatingSpeed(walk.velocity, direction, distance, seconds) : { forward: walkSpeed, sideways: 0 };
        if(speed.forward * seconds >= distance) {
            return true;
        }

        walk.velocity = getVelocity(direction, speed.forward, speed.sideways);
        if(onIce && this.hitsBoards(x, y, walk, seconds)) {
            walk.velocity = getVelocity(direction, Math.max(0, speed.forward), 0);
        }

        penguin.setX(x + walk.velocity.x * seconds);
        penguin.setY(y + walk.velocity.y * seconds);

        return false;
    }

    hitsBoards(x, y, walk, seconds) {
        const nextX = x + walk.velocity.x * seconds;
        const nextY = y + walk.velocity.y * seconds;

        return !this.ice.contains(nextX, nextY) && this.ice.contains(walk.x, walk.y);
    }
}

function getSkatingSpeed(velocity = { x: 0, y: 0 }, direction, distance, seconds) {
    const forward = velocity.x * direction.x + velocity.y * direction.y;
    const sideways = velocity.y * direction.x - velocity.x * direction.y;
    const brakeSpeed = Math.sqrt(2 * POWER * distance);
    const maxDrift = distance * GRIP;

    return {
        forward: Math.min(TOP_SPEED, brakeSpeed, forward + POWER * seconds),
        sideways: Phaser.Math.Clamp(sideways * Math.exp(-GRIP * seconds), -maxDrift, maxDrift)
    };
}

function getVelocity(direction, forward, sideways) {
    return {
        x: direction.x * forward - direction.y * sideways,
        y: direction.y * forward + direction.x * sideways
    };
}
