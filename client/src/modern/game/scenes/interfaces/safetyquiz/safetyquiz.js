import { createAnimation } from "../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_INTERFACE_SAFETY_QUIZ } from "../../sceneNames";
import { answerQuestion, collectReward, openModeratorInfo, showScreen, startQuiz } from "./safetyquizHelper";

const QUIZ_SOUNDS = [
    "safetyquiz_close",
    "safetyquiz_correctAnswer",
    "safetyquiz_wrongAnswer"
];

export class InterfaceSafetyQuizScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_SAFETY_QUIZ);
    }

    init(data = {}) {
        super.init(data);
        this.screens = {};
        this.progress = [];
        this.dots = [];
        this.answers = [];
        this.currentQuestion = 0;
        this.allCorrect = true;
        this.startOnQuiz = data.startOnQuiz == true;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "safetyquiz",
            paths: ["assets/interfaces/safetyquiz/safetyquiz.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "moderator",
            paths: ["assets/interfaces/moderator/moderator.json"]
        });

        for(const name of QUIZ_SOUNDS) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.AUDIO,
                name: name,
                paths: ["assets/interfaces/safetyquiz/" + name + ".mp3"]
            });
        }
    }

    createContent() {
        // safetyquizBlocker
        const safetyquizBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        safetyquizBlocker.setOrigin(0, 0);

        // safetyquizIntro
        const safetyquizIntro = this.add.image(58, 57, "safetyquiz", "safetyquiz/intro");
        safetyquizIntro.setOrigin(0, 0);

        // safetyquizQuiz
        const safetyquizQuiz = this.add.image(58, 35, "safetyquiz", "safetyquiz/quiz");
        safetyquizQuiz.setOrigin(0, 0);

        // safetyquizTryagain
        const safetyquizTryagain = this.add.image(58, 57, "safetyquiz", "safetyquiz/tryagain");
        safetyquizTryagain.setOrigin(0, 0);

        // safetyquizCongrats
        const safetyquizCongrats = this.add.image(58, 57, "safetyquiz", "safetyquiz/congrats");
        safetyquizCongrats.setOrigin(0, 0);

        // safetyquizIntroQuizButton
        const safetyquizIntroQuizButton = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/introQuizBtn/Up");
        safetyquizIntroQuizButton.setOrigin(0, 0);

        // safetyquizQuizReward
        const safetyquizQuizReward = this.add.image(0, 0, "safetyquiz", "safetyquiz/quizReward");
        safetyquizQuizReward.setOrigin(0, 0);

        // safetyquizPuffle
        const safetyquizPuffle = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/puffle/0001");
        safetyquizPuffle.setOrigin(0, 0);

        // safetyquizQuestion
        const safetyquizQuestion = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/question1");
        safetyquizQuestion.setOrigin(0, 0);

        // safetyquizAnswer1
        const safetyquizAnswer1 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/answers/q1a1/up");
        safetyquizAnswer1.setOrigin(0, 0);

        // safetyquizAnswer2
        const safetyquizAnswer2 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/answers/q1a2/up");
        safetyquizAnswer2.setOrigin(0, 0);

        // safetyquizAnswer3
        const safetyquizAnswer3 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/answers/q1a3/up");
        safetyquizAnswer3.setOrigin(0, 0);

        // safetyquizAnswer4
        const safetyquizAnswer4 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/answers/q1a4/up");
        safetyquizAnswer4.setOrigin(0, 0);

        // safetyquizProgressTrack
        const safetyquizProgressTrack = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/track1");
        safetyquizProgressTrack.setOrigin(0, 0);

        // safetyquizProgressDot1
        const safetyquizProgressDot1 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot1_number");
        safetyquizProgressDot1.setOrigin(0, 0);

        // safetyquizProgressDot2
        const safetyquizProgressDot2 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot2_number");
        safetyquizProgressDot2.setOrigin(0, 0);

        // safetyquizProgressDot3
        const safetyquizProgressDot3 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot3_number");
        safetyquizProgressDot3.setOrigin(0, 0);

        // safetyquizProgressDot4
        const safetyquizProgressDot4 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot4_number");
        safetyquizProgressDot4.setOrigin(0, 0);

        // safetyquizProgressDot5
        const safetyquizProgressDot5 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot5_number");
        safetyquizProgressDot5.setOrigin(0, 0);

        // safetyquizProgressDot6
        const safetyquizProgressDot6 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot6_number");
        safetyquizProgressDot6.setOrigin(0, 0);

        // safetyquizBigPuffle
        const safetyquizBigPuffle = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/bigPuffle/0001");
        safetyquizBigPuffle.setOrigin(0, 0);

        // safetyquizTryQuizButton
        const safetyquizTryQuizButton = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/tryQuizBtn/Up");
        safetyquizTryQuizButton.setOrigin(0, 0);

        // safetyquizModInfoButton
        const safetyquizModInfoButton = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/modInfoBtn/Up");
        safetyquizModInfoButton.setOrigin(0, 0);

        // safetyquizReward
        const safetyquizReward = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/reward/0001");
        safetyquizReward.setOrigin(0, 0);

        // safetyquizCollectButton
        const safetyquizCollectButton = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/collectBtn/Up");
        safetyquizCollectButton.setOrigin(0, 0);

        // safetyquizDoneButton
        const safetyquizDoneButton = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/doneBtn/Up");
        safetyquizDoneButton.setOrigin(0, 0);

        // safetyquizCloseButton
        const safetyquizCloseButton = this.add.image(1405, 55, "moderator", "moderator/close");
        safetyquizCloseButton.setOrigin(0, 0);

        // Setting instances starts here
        this.safetyquiz_quiz_reward = safetyquizQuizReward;
        this.safetyquiz_puffle = safetyquizPuffle;
        this.safetyquiz_question = safetyquizQuestion;
        this.safetyquiz_progress_track = safetyquizProgressTrack;
        this.safetyquiz_big_puffle = safetyquizBigPuffle;
        this.safetyquiz_reward = safetyquizReward;
        this.safetyquiz_collect_button = safetyquizCollectButton;
        this.safetyquiz_done_button = safetyquizDoneButton;

        this.answers.push(safetyquizAnswer1);
        this.answers.push(safetyquizAnswer2);
        this.answers.push(safetyquizAnswer3);
        this.answers.push(safetyquizAnswer4);

        this.dots.push(safetyquizProgressDot1);
        this.dots.push(safetyquizProgressDot2);
        this.dots.push(safetyquizProgressDot3);
        this.dots.push(safetyquizProgressDot4);
        this.dots.push(safetyquizProgressDot5);
        this.dots.push(safetyquizProgressDot6);

        this.progress.push(safetyquizProgressTrack);
        this.progress.push(...this.dots);

        this.screens["intro"] = [safetyquizIntro, safetyquizIntroQuizButton];
        this.screens["quiz"] = [safetyquizQuiz, safetyquizQuizReward, safetyquizPuffle, safetyquizQuestion, ...this.answers];
        this.screens["tryagain"] = [safetyquizTryagain, safetyquizBigPuffle, safetyquizTryQuizButton, safetyquizModInfoButton];
        this.screens["congrats"] = [safetyquizCongrats, safetyquizReward, safetyquizCollectButton, safetyquizDoneButton];
        // Setting instances ends here

        // Creating animations starts here
        createAnimation({
            "scene": this,
            "logicalAnimationKey": "safetyquiz_puffle_thinking",
            "phaserAnimationKey": "safetyquiz_puffle_thinking_play",
            "textureKey": "safetyquiz",
            "framePrefix": "safetyquiz/puffle/",
            "frames": Array.from({ length: 34 }, (_, i) => String(i + 32).padStart(4, "0")),
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "safetyquiz_puffle_correct",
            "phaserAnimationKey": "safetyquiz_puffle_correct_play",
            "textureKey": "safetyquiz",
            "framePrefix": "safetyquiz/puffle/",
            "frames": Array.from({ length: 41 }, (_, i) => String(i + 66).padStart(4, "0")),
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "safetyquiz_puffle_wrong",
            "phaserAnimationKey": "safetyquiz_puffle_wrong_play",
            "textureKey": "safetyquiz",
            "framePrefix": "safetyquiz/puffle/",
            "frames": Array.from({ length: 41 }, (_, i) => String(i + 107).padStart(4, "0")),
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "safetyquiz_big_puffle_blink",
            "phaserAnimationKey": "safetyquiz_big_puffle_blink_play",
            "textureKey": "safetyquiz",
            "framePrefix": "safetyquiz/bigPuffle/",
            "frames": Array.from({ length: 30 }, (_, i) => String(i + 2).padStart(4, "0")),
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "safetyquiz_reward",
            "phaserAnimationKey": "safetyquiz_reward_play",
            "textureKey": "safetyquiz",
            "framePrefix": "safetyquiz/reward/",
            "frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": 0
        });
        // Creating animations ends here

        // Setting all interactives sprites starts here
        safetyquizBlocker.setInteractive();
        safetyquizCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizIntroQuizButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizTryQuizButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizModInfoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizCollectButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizDoneButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizAnswer1.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizAnswer2.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizAnswer3.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquizAnswer4.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        safetyquizCloseButton.on("pointerup", () => {
            this.audioManager.play("safetyquiz_close");
            this.time.delayedCall(300, () => {
                this.sceneManager.stop(SCENE_INTERFACE_SAFETY_QUIZ);
            });
        });

        safetyquizIntroQuizButton.on("pointerover", () => {
            safetyquizIntroQuizButton.setFrame("safetyquiz/introQuizBtn/Over");
        });

        safetyquizIntroQuizButton.on("pointerout", () => {
            safetyquizIntroQuizButton.setFrame("safetyquiz/introQuizBtn/Up");
        });

        safetyquizIntroQuizButton.on("pointerdown", () => {
            safetyquizIntroQuizButton.setFrame("safetyquiz/introQuizBtn/Down");
        });

        safetyquizTryQuizButton.on("pointerover", () => {
            safetyquizTryQuizButton.setFrame("safetyquiz/tryQuizBtn/Over");
        });

        safetyquizTryQuizButton.on("pointerout", () => {
            safetyquizTryQuizButton.setFrame("safetyquiz/tryQuizBtn/Up");
        });

        safetyquizTryQuizButton.on("pointerdown", () => {
            safetyquizTryQuizButton.setFrame("safetyquiz/tryQuizBtn/Down");
        });

        safetyquizModInfoButton.on("pointerover", () => {
            safetyquizModInfoButton.setFrame("safetyquiz/modInfoBtn/Over");
        });

        safetyquizModInfoButton.on("pointerout", () => {
            safetyquizModInfoButton.setFrame("safetyquiz/modInfoBtn/Up");
        });

        safetyquizModInfoButton.on("pointerdown", () => {
            safetyquizModInfoButton.setFrame("safetyquiz/modInfoBtn/Down");
        });

        safetyquizCollectButton.on("pointerover", () => {
            safetyquizCollectButton.setFrame("safetyquiz/collectBtn/Over");
        });

        safetyquizCollectButton.on("pointerout", () => {
            safetyquizCollectButton.setFrame("safetyquiz/collectBtn/Up");
        });

        safetyquizCollectButton.on("pointerdown", () => {
            safetyquizCollectButton.setFrame("safetyquiz/collectBtn/Down");
        });

        safetyquizDoneButton.on("pointerover", () => {
            safetyquizDoneButton.setFrame("safetyquiz/doneBtn/Over");
        });

        safetyquizDoneButton.on("pointerout", () => {
            safetyquizDoneButton.setFrame("safetyquiz/doneBtn/Up");
        });

        safetyquizDoneButton.on("pointerdown", () => {
            safetyquizDoneButton.setFrame("safetyquiz/doneBtn/Down");
        });

        safetyquizIntroQuizButton.on("pointerup", () => {
            safetyquizIntroQuizButton.setFrame("safetyquiz/introQuizBtn/Up");
            startQuiz(this);
        });

        safetyquizTryQuizButton.on("pointerup", () => {
            safetyquizTryQuizButton.setFrame("safetyquiz/tryQuizBtn/Up");
            startQuiz(this);
        });

        safetyquizModInfoButton.on("pointerup", () => {
            openModeratorInfo(this);
        });

        safetyquizCollectButton.on("pointerup", () => {
            safetyquizCollectButton.setFrame("safetyquiz/collectBtn/Up");
            collectReward(this);
        });

        safetyquizDoneButton.on("pointerup", () => {
            openModeratorInfo(this);
        });

        safetyquizAnswer1.on("pointerup", () => {
            answerQuestion(this, 1);
        });

        safetyquizAnswer2.on("pointerup", () => {
            answerQuestion(this, 2);
        });

        safetyquizAnswer3.on("pointerup", () => {
            answerQuestion(this, 3);
        });

        safetyquizAnswer4.on("pointerup", () => {
            answerQuestion(this, 4);
        });
        // All interactive events end here

        if(this.startOnQuiz) {
            startQuiz(this);
        }

        if(!this.startOnQuiz) {
            showScreen(this, "intro");
        }

        this.sceneManager.sendToTop(SCENE_INTERFACE_SAFETY_QUIZ);
    }
}
