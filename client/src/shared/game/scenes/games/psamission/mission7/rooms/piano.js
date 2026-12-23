import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

const SONG = [4, 9, 4, 8, 7, 8, 7, 6, 8, 7, 4, 2];
const CHEER_UP = { gone: "goneCurious", curious: "curiousHappy", angry: "angryCurious", sad: "sadCurious" };
const LET_DOWN = { curious: "curiousSad", sad: "sadAngry", angry: "angryGone", happy: "happySad" };
const NEXT_MOODS = {
    curiousSad: "sad", sadAngry: "angry", angryGone: "gone", sadCurious: "curious", angryCurious: "curious",
    curiousHappy: "happy", happySad: "sad", scaredGone: "gone", goneCurious: "curious"
};

export class PianoRoom extends Mission7Room {
    create() {
        this.still = true;
        this.mood = "curious";
        this.songPos = 0;
        this.songFinished = false;

        // stage
        this.add.image(-4, 0, "stage");

        // puffle
        const puffle = this.add.sprite(448, 53, "puffle/0001/0001");

        const puffleButton = this.addHitArea(698, 84, "puffleButtonHit");
        const happyPuffleButton = this.addHitArea(447, 235, "happyPuffleButtonHit");

        // piano
        this.add.image(353, 0, "piano");

        // key1
        const key1 = this.add.sprite(446, 646, "key1/0001");

        const key1Button = this.addHitArea(449, 649, "key1ButtonHit");

        // key2
        const key2 = this.add.sprite(529, 646, "key2/0001");

        const key2Button = this.addHitArea(532, 649, "key2ButtonHit");

        // key3
        const key3 = this.add.sprite(612, 646, "key3/0001");

        const key3Button = this.addHitArea(615, 649, "key3ButtonHit");

        // key4
        const key4 = this.add.sprite(695, 646, "key4/0001");

        const key4Button = this.addHitArea(698, 649, "key4ButtonHit");

        // key5
        const key5 = this.add.sprite(778, 646, "key5/0001");

        const key5Button = this.addHitArea(781, 649, "key5ButtonHit");

        // key6
        const key6 = this.add.sprite(861, 646, "key6/0001");

        const key6Button = this.addHitArea(864, 649, "key6ButtonHit");

        // key7
        const key7 = this.add.sprite(944, 646, "key7/0001");

        const key7Button = this.addHitArea(947, 649, "key7ButtonHit");

        // key8
        const key8 = this.add.sprite(1027, 646, "key8/0001");

        const key8Button = this.addHitArea(1030, 649, "key8ButtonHit");

        // key9
        const key9 = this.add.sprite(1111, 646, "key9/0001");

        const key9Button = this.addHitArea(1114, 649, "key9ButtonHit");

        // key10
        const key10 = this.add.sprite(1195, 646, "key10/0001");

        const key10Button = this.addHitArea(1198, 649, "key10ButtonHit");

        // pianoFront
        this.add.image(434, 387, "pianoFront");

        // sheetMusic
        const sheetMusic = this.add.sprite(766, 256, "sheetMusic/0001");

        const leftExit = this.addHitArea(-13, 20, "leftExitHit", false);
        const rightExit = this.addHitArea(1405, 20, "rightExitHit", false);
        const musicButton = this.addHitArea(773, 285, "musicButtonHit");

        // Creating animations starts here
        this.createPoses("puffle", 75, [1, 3, 5, 11, 14]);
        for(const pose of ["0002", "0004", "0008", "0009", "0010", "0012"]) {
            this.createAnimation(`puffle/${pose}`, 7, 0);
        }

        this.createAnimation("puffle/0006", 55, 0);
        this.createAnimation("puffle/0013", 135, 0);
        this.createAnimation("puffle/0015", 30, 0);
        this.createAnimation("puffle/0016", 25, 0);
        // Creating animations ends here

        puffle.labels = {
            curious: 1, curiousSad: 2, sad: 3, sadAngry: 4, angry: 5, angryGone: 6, gone: 7, sadCurious: 8, angryCurious: 9,
            curiousHappy: 10, happy: 11, happySad: 12, happyWalk: 13, forward: 14, scaredGone: 15, goneCurious: 16
        };
        this.puffle = puffle;
        this.sheetMusic = sheetMusic;
        this.showOnFrames(puffle, puffleButton, 1, 6);
        this.showOnFrames(puffle, happyPuffleButton, 14);

        // All interactive events start here
        const keys = [key1, key2, key3, key4, key5, key6, key7, key8, key9, key10];
        const keyButtons = [
            key1Button, key2Button, key3Button, key4Button, key5Button, key6Button, key7Button, key8Button, key9Button, key10Button
        ];
        keyButtons.forEach((button, note) => this.addKey(keys[note], button, note));
        puffleButton.on("pointerup", () => this.changeMood("scaredGone"));
        happyPuffleButton.on("pointerup", () => this.showMessage("piano", "message3"));
        musicButton.on("pointerup", () => this.useMusicStand());
        this.closeUpExits([leftExit, rightExit], () => this.game.goToRoom("theatre", this.state.puffleHappy ? -1850 : -1500));
        // All interactive events end here

        this.goto(puffle, "curious");
        sheetMusic.visible = this.state.music;
        puffle.visible = !this.state.puffleHappy;
        this.refresh(puffle);
    }

    addKey(key, button, note) {
        const press = () => {
            this.goto(key, 2);
            this.playSound(`pianoNote${note + 1}`);
            this.playNote(note);
        };

        button.on("pointerdown", press);
        button.on("pointerover", (pointer) => {
            if(pointer.isDown) {
                press();
            }
        });

        button.on("pointerup", () => this.goto(key, 1));
        button.on("pointerout", () => this.goto(key, 1));
    }

    playNote(note) {
        if(this.songFinished || this.state.puffleHappy) {
            return;
        }

        if(note !== SONG[this.songPos]) {
            this.songPos = 0;
            this.changeMood(LET_DOWN[this.mood]);

            return;
        }

        this.songPos++;
        if(this.songPos < SONG.length) {
            this.changeMood(CHEER_UP[this.mood]);
            return;
        }

        this.songFinished = true;
        this.state.puffleHappy = true;
        this.game.lockControls(true);
        this.goto(this.puffle, "happyWalk");
        this.puffle.once("animationcomplete", () => {
            this.game.lockControls(false);
            this.goto(this.puffle, "forward");
        });
    }

    changeMood(film) {
        if(film == null || currentFrame(this.puffle) === this.puffle.labels[film]) {
            return;
        }

        this.goto(this.puffle, film);
        this.puffle.once("animationcomplete", () => {
            this.mood = NEXT_MOODS[film];
            this.goto(this.puffle, this.mood);
        });
    }

    useMusicStand() {
        const { state, sheetMusic } = this;
        if(this.holding(ITEMS.sheetMusic) && this.putDown(ITEMS.sheetMusic)) {
            state.music = true;
            sheetMusic.visible = true;

            return;
        }

        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        if(!state.music) {
            state.needMusic = true;
            this.showMessage("piano", "message2");

            return;
        }

        if(this.game.swapItem(ITEMS.nothing, ITEMS.sheetMusic)) {
            state.music = false;
            sheetMusic.visible = false;
        }
    }
}
