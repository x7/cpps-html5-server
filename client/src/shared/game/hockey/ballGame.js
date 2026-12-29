import Phaser from "phaser";
import { PuckPhysics } from './puckPhysics.js';

const TICK_TIME = 1000 / 24;
const MAX_MISSED_TICKS = 3000;
const MIN_HIT_DISTANCE = 40;
const HIT_SLOWNESS = 6;
const MAX_SOUND_DELAY = 12;

export class BallGame {
    constructor(scene, { puck, corners, leftNet, rightNet, boundingBox }, sendPuckMove, playSound = () => {}) {
        const middle = puck.getCenter();
        puck.setOrigin(0.5);
        puck.setPosition(middle.x, middle.y);

        this.scene = scene;
        this.puck = puck;
        this.sendPuckMove = sendPuckMove;
        this.playSound = playSound;
        this.isMuted = false;
        this.lastWalk = null;
        this.pendingHits = 0;
        this.time = 0;
        this.physics = new PuckPhysics({
            puck: puck.getBounds(),
            walls: createWalls(corners),
            leftNet: leftNet.getBounds(),
            rightNet: rightNet.getBounds(),
            area: boundingBox.getBounds()
        }, (sound) => this.makeSound(sound));
        this.lastPosition = { x: middle.x, y: middle.y };
    }

    update(delta) {
        this.time += delta;
        while(this.time >= TICK_TIME) {
            this.time -= TICK_TIME;
            this.tick();
        }

        this.drawPuck();
        this.checkPlayerHit();
    }

    tick() {
        this.lastPosition = { x: this.physics.x, y: this.physics.y };
        this.physics.tick();

        if(this.physics.isStopped()) {
            this.lastPosition = { x: this.physics.x, y: this.physics.y };
        }
    }

    drawPuck() {
        const progress = this.time / TICK_TIME;
        const x = Phaser.Math.Linear(this.lastPosition.x, this.physics.x, progress);
        const y = Phaser.Math.Linear(this.lastPosition.y, this.physics.y, progress);

        this.puck.setPosition(x, y);
    }

    receivePuck({ x, y, speedX, speedY, age, penguin }) {
        const ownHit = penguin?.username === this.scene.client.getUsername();
        if(ownHit && this.pendingHits > 0) {
            this.pendingHits--;
            return;
        }

        const missedTicks = Math.min(MAX_MISSED_TICKS, Math.floor(age / TICK_TIME));
        this.pendingHits = 0;
        this.isMuted = missedTicks > MAX_SOUND_DELAY;
        this.hitPuck(x, y, speedX, speedY);
        for(let tick = 0; tick < missedTicks; tick++) {
            this.tick();
        }

        this.isMuted = false;
    }

    makeSound(sound) {
        if(!this.isMuted && !this.physics.isStopped()) {
            this.playSound(sound);
        }
    }

    hitPuck(x, y, speedX, speedY) {
        this.lastPosition = { x: this.puck.x, y: this.puck.y };
        this.physics.hit(x, y, speedX, speedY);
        this.makeSound("kick");
    }

    checkPlayerHit() {
        const { client, movementManager } = this.scene;
        const walk = movementManager.getWalk(client);
        if(walk == null || walk === this.lastWalk || !this.puck.getBounds().contains(client.getX(), client.getY())) {
            return;
        }

        const x = Math.round(this.puck.x);
        const y = Math.round(this.puck.y);
        const distanceX = walk.x - x;
        const distanceY = walk.y - y;
        if(Math.hypot(distanceX, distanceY) <= MIN_HIT_DISTANCE) {
            return;
        }

        this.lastWalk = walk;
        this.pendingHits++;

        const speedX = Math.floor(distanceX / HIT_SLOWNESS);
        const speedY = Math.floor(distanceY / HIT_SLOWNESS);
        this.hitPuck(x, y, speedX, speedY);
        this.sendPuckMove(x, y, speedX, speedY);
    }
}

function createWalls(corners) {
    const points = corners.map((corner) => corner.getCenter());

    return points.map((point, index) => {
        const nextPoint = points[(index + 1) % points.length];
        const width = nextPoint.x - point.x;
        const height = nextPoint.y - point.y;

        return { x: point.x, y: point.y, width: width, height: height, length: Math.hypot(width, height) };
    });
}
