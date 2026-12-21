import Phaser from "phaser";
import { clipName, frameNumber } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

const SEGMENT_SCALES = [
    0.04488, 0.07253, 0.09825, 0.12918, 0.158, 0.19383, 0.22818, 0.26941, 0.30756, 0.36316, 0.401,
    0.47348, 0.54228, 0.64026, 0.77727, 0.89679, 1.02495, 1.14902, 1.49533, 2.05145, 2.94833
];

export class MinigameRoom extends MissionRoom {
    create() {
        this.boxX = 380;
        this.boxY = 200;
        this.ymove = 0;
        this.gameplay = "smooth";
        this.downhill = true;
        this.damage = 0;
        this.landscapeScale = 1;
        this.sledLabel = null;
        this.ended = false;

        // minigameBackground
        this.add.image(-51, -168, "minigameBackground");

        // landscape
        this.landscape = this.add.sprite(761.5, 360, "landscape/0001");
        this.landscape.setDisplayOrigin(955.5, 272);

        // minigameLayer100
        this.add.image(-869, 20, "minigameLayer100");

        // segments
        this.segments = SEGMENT_SCALES.map((scale, idx) => this.createSegment(scale, SEGMENT_SCALES.length - idx));

        // trackHits
        this.hits = ["trackJump", "trackBump", "trackLog"].map((prefix) => {
            const hit = this.add.image(0, 0, "trackBand");
            hit.setDisplayOrigin(1329, 443);
            hit.isHit = true;
            hit.prefix = prefix;

            return hit;
        });

        // sled
        this.sled = this.addContainer(0, 0);
        this.target = this.sled;

        // sledBox
        this.sledBox = this.scene.add.rectangle(-29.2, -50.2, 66.6, 420.7);
        this.sledBox.setOrigin(0, 0);
        this.sledBox.visible = false;
        this.sled.add(this.sledBox);

        // sledPieces
        this.sledPieces = this.add.sprite(-1115, -468, "sledPieces/0001");

        // riders
        this.riders = [
            this.createRider("sledding0", 10, [-220, -174.5], [-122, -169.5], [-198, -78.5]),
            this.createRider("landing0", 5, [-253, -144.5], [-149, -139.5], [-228, -49.5]),
            this.createRider("sledding1", 10, [-235, -154.5], [-229, -148.5], [-169, -63.5]),
            this.createRider("landing1", 5, [-384, -135.5], [-259, -128.5], [-192, -49.5]),
            this.createRider("sledding2", 10, [-230, -149.5], [-222, -142.5], [-159, -72.5]),
            this.createRider("landing2", 5, [-398, -142.5], [-257, -135.5], [-206, -72.5]),
            this.createRider("sledding3", 10, [-359, -166.5], [-211, -160.5], [-159, -90.5]),
            this.createRider("landing3", 5, [-412, -140.5], [-253, -133.5], [-202, -69.5])
        ];

        // sledShadow
        this.sledShadow = this.add.sprite(-598.4, 74.7, "sledShadow/0001");
        this.sledShadow.setScale(0.8);

        this.target = null;

        // crash
        const crashRings = this.add.sprite(0, 0, "crashRings/0001");
        const crash = this.add.sprite(0, 0, "crash/0001");
        const crashBody = this.add.sprite(0, 0, "crashBody/0001");
        const crashOver = this.add.sprite(0, 0, "crashOver/0001");

        // Creating animations starts here
        this.createSequence("sledPieces", 2, 11);
        this.createSequence("sledPieces", 12, 21);
        this.createSequence("sledPieces", 22, 31);
        this.createAnimation("sledShadow", 3);
        this.createAnimation("crashRings", 100, 0);
        this.createAnimation("crash", 100, 0);
        this.createAnimation("crashBody", 100, 0);
        this.createAnimation("crashOver", 100, 0);
        // Creating animations ends here

        this.crash = [crashRings, crash, crashBody, crashOver];
        this.soundOnFrames(this.sledPieces, "sledpiececrash1", 2, 12, 22);

        this.soundOnFrames(crashRings, "sledcrash2", 1);
        this.onFrame(crashRings, 100, () => {
            this.state.wakeUp = true;
            this.game.goToRoom("crashsite", -630);
        });

        const color = this.scene.getPlayerColor();
        for(const body of [crashBody, ...this.riders.map((rider) => rider.parts[1])]) {
            body.setTint(color).setTintMode(Phaser.TintModes.FILL);
        }

        for(const part of [...this.crash, ...this.riders.flatMap((rider) => rider.parts), this.sledShadow]) {
            part.visible = false;
        }

        this.showSegments();
        this.shiftSegments();
        this.moveSled(380.75);
        this.showSled("sledding0");
    }

    createRider(label, length, [x, y], [bodyX, bodyY], [overX, overY]) {
        const parts = [
            this.add.sprite(x, y, `${label}/0001`),
            this.add.sprite(bodyX, bodyY, `${label}Body/0001`),
            this.add.sprite(overX, overY, `${label}Over/0001`)
        ];
        for(const part of parts) {
            this.createAnimation(clipName(part), length, 0);
        }

        return { label: label, parts: parts };
    }

    createSegment(scale, startFrame) {
        const band = this.add.image(0, 0, "trackBand");
        const parts = [band];
        for(let idx = 0; idx < 12; idx++) {
            parts.push(this.add.image(0, 0, "track/0001/1"));
        }

        for(const part of parts) {
            part.setDisplayOrigin(1329, 443);
            part.setScale(scale * 1.6);
        }

        return { band: band, parts: parts.slice(1), frame: startFrame };
    }

    enter() {
        this.game.scrollable = false;
        this.playSound("MGsnd316", 32767);
    }

    tick() {
        if(this.ended) {
            return;
        }

        this.advanceTrack();
        if(this.ended) {
            return;
        }

        this.ride();
        this.shiftSegments();
    }

    advanceTrack() {
        for(const segment of this.segments) {
            segment.frame += 1;
            this.trackEvent(segment.frame);
        }

        if(!this.ended) {
            this.showSegments();
        }
    }

    trackEvent(frame) {
        const gameplay = { 520: "goingdownhill", 681: "losingcontrol", 840: "outofcontrol" };
        const downhill = { 551: false, 579: true, 606: false, 650: true };
        if(gameplay[frame] != null) {
            this.gameplay = gameplay[frame];
        }

        if(downhill[frame] != null) {
            this.downhill = downhill[frame];
        }

        if(frame === 1010) {
            this.sledOver();
        }
    }

    showSegments() {
        for(const segment of this.segments) {
            const frame = frameNumber(segment.frame);
            segment.band.setFrame(segment.frame < 880 ? "trackBand" : "trackBandLate");
            segment.parts.forEach((part, idx) => this.showFrame(part, `track/${frame}/${idx + 1}`));
        }

        const front = this.segments[this.segments.length - 1];
        for(const hit of this.hits) {
            this.showFrame(hit, `${hit.prefix}/${frameNumber(front.frame)}`);
        }
    }

    showFrame(image, name) {
        image.hasFrame = this.scene.textures.get(this.textureKey).has(name);
        image.visible = image.hasFrame && !image.isHit;
        if(image.hasFrame) {
            image.setFrame(name);
        }
    }

    ride() {
        const landed = Math.round(this.boxY) >= 200;
        if(this.boxY > 210) {
            this.boxY -= 1;
        }

        this.moveSled(this.scene.input.activePointer.x / 2);
        if(this.gameplay === "smooth") {
            this.smoothJump();
        }

        if(this.gameplay === "goingdownhill") {
            this.goingDownhill();
        }

        if(this.gameplay === "losingcontrol" || this.gameplay === "outofcontrol") {
            this.outOfControl();
        }

        this.landscape.setScale(this.landscapeScale);
        this.crashDamage(landed);
        if(this.hitsTrack(2, this.sledBox)) {
            this.hitLog(landed);
        }

        if(this.ended) {
            return;
        }

        this.showSled(`${landed ? "landing" : "sledding"}${this.damage}`);
    }

    smoothJump() {
        this.landscapeScale += 0.001;
        this.boxY += this.ymove;
        this.settle([[-0.3, 0.3], [-0.1, 0.1], [-0.05, 0.05], [3, -3], [1, -1], [0.5, null]]);
        this.bounce(this.sledBox, 1);
    }

    goingDownhill() {
        this.landscapeScale += 0.001;
        const low = this.downhill ? 206 : 190;
        if(Math.round(this.boxY) <= low) {
            this.boxY += 0.6;
        }

        if(Math.round(this.boxY) >= low + 2) {
            this.boxY -= 0.6;
        }
    }

    outOfControl() {
        this.landscapeScale += 0.003;
        this.boxY += this.ymove;
        this.wobble();
        if(this.boxY > 150) {
            this.ymove += 1;
        }

        this.settle([[-3, 3], [-1, 1], [-0.5, 0.5], [3, -3], [1, -1], [0.5, -0.5]]);
        this.bounce(null, 2);
    }

    wobble() {
        const x = Math.round(this.boxX);
        if(this.downhill) {
            this.downhill = x < 395;
            this.boxX += x < 395 ? 0.2 : 0;

            return;
        }

        this.downhill = x <= 365;
        this.boxX -= x > 365 ? 0.2 : 0;
    }

    settle(steps) {
        const diff = this.boxY - 200;
        const step = steps.find(([limit]) => (limit < 0 ? diff < limit : diff > limit));
        if(step == null) {
            return;
        }

        this.ymove = step[1] === null ? 0 : this.ymove + step[1];
    }

    bounce(target, bumpLift) {
        if(this.hitsTrack(0, target)) {
            this.ymove -= 3;
            return;
        }

        if(this.hitsTrack(1, target)) {
            this.ymove += bumpLift;
            return;
        }

        this.ymove *= 0.9;
    }

    hitsTrack(idx, target) {
        const hit = this.hits[idx];
        if(!hit.hasFrame) {
            return false;
        }

        const bounds = target == null ? this.sledBounds() : target.getBounds();

        return Phaser.Geom.Intersects.RectangleToRectangle(hit.getBounds(), bounds);
    }

    sledBounds() {
        const parts = this.sled.list.filter((part) => part.visible || part === this.sledBox);

        return parts.map((part) => part.getBounds()).reduce((all, bounds) => Phaser.Geom.Rectangle.Union(all, bounds));
    }

    crashDamage(landed) {
        const levels = { goingdownhill: 1, losingcontrol: 2, outofcontrol: 3 };
        const level = levels[this.gameplay];
        if(level == null || this.damage >= level || !landed) {
            return;
        }

        this.damage = level;
        this.breakSled();
    }

    hitLog(landed) {
        if(this.damage > 3) {
            this.scene.stopAllSounds();
            this.sledOver();

            return;
        }

        this.damage += 1;
        if(landed && this.damage <= 3) {
            this.breakSled();
        }
    }

    breakSled() {
        this.play(this.sledPieces, this.damage * 10 - 8);
    }

    showSled(label) {
        const rider = this.riders.find((entry) => entry.label === label);
        if(label === this.sledLabel || rider == null) {
            return;
        }

        for(const entry of this.riders) {
            entry.parts.forEach((part) => {
                part.visible = entry === rider;
            });
        }

        rider.parts.forEach((part) => part.play(`${this.key}/${clipName(part)}`));
        this.sledLabel = label;
        this.sledShadow.visible = label.startsWith("landing");
        if(!this.sledShadow.visible) {
            return;
        }

        this.sledShadow.play(`${this.key}/sledShadow`);
        this.playSound("hitsnow1");
    }

    moveSled(x) {
        this.sled.setPosition(x * 2, 533);
    }

    shiftSegments() {
        const shiftX = this.boxX - 380.75;
        const shiftY = this.boxY - 200;
        this.segments.forEach((segment, idx) => {
            const x = (380.75 - shiftX * (idx + 1)) * 2;
            const y = (200 - shiftY * (idx + 1) - 60) * 2;
            segment.band.setPosition(x, y);
            segment.parts.forEach((part) => part.setPosition(x, y));
        });

        const front = this.segments[this.segments.length - 1].band;
        for(const hit of this.hits) {
            hit.setPosition(front.x, front.y);
            hit.setScale(front.scaleX);
        }
    }

    sledOver() {
        this.ended = true;
        for(const object of this.container.list) {
            object.visible = false;
        }

        for(const part of this.crash) {
            part.visible = true;
            part.play(`${this.key}/${clipName(part)}`);
        }
    }
}
