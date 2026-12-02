import { createAnimation } from "../../../../animations/animations";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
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
            type: ASSET_TYPES.PACK,
            name: "safetyquiz",
            paths: ["assets/interfaces/safetyquiz/safetyquiz-pack.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "moderator",
            paths: ["assets/interfaces/moderator/moderator-pack.json"]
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
        // safetyquiz_blocker
        const safetyquiz_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        safetyquiz_blocker.setOrigin(0, 0);

        // safetyquiz_intro
        const safetyquiz_intro = this.add.image(58, 57, "safetyquiz", "safetyquiz/intro");
        safetyquiz_intro.setOrigin(0, 0);

        // safetyquiz_quiz
        const safetyquiz_quiz = this.add.image(58, 35, "safetyquiz", "safetyquiz/quiz");
        safetyquiz_quiz.setOrigin(0, 0);

        // safetyquiz_tryagain
        const safetyquiz_tryagain = this.add.image(58, 57, "safetyquiz", "safetyquiz/tryagain");
        safetyquiz_tryagain.setOrigin(0, 0);

        // safetyquiz_congrats
        const safetyquiz_congrats = this.add.image(58, 57, "safetyquiz", "safetyquiz/congrats");
        safetyquiz_congrats.setOrigin(0, 0);

        // safetyquiz_intro_quiz_button
        const safetyquiz_intro_quiz_button = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/introQuizBtn/Up");
        safetyquiz_intro_quiz_button.setOrigin(0, 0);

        // safetyquiz_quiz_reward
        const safetyquiz_quiz_reward = this.add.image(0, 0, "safetyquiz", "safetyquiz/quizReward");
        safetyquiz_quiz_reward.setOrigin(0, 0);

        // safetyquiz_puffle
        const safetyquiz_puffle = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/puffle/0001");
        safetyquiz_puffle.setOrigin(0, 0);

        // safetyquiz_question
        const safetyquiz_question = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/question1");
        safetyquiz_question.setOrigin(0, 0);

        // safetyquiz_answer_1
        const safetyquiz_answer_1 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/answers/q1a1/up");
        safetyquiz_answer_1.setOrigin(0, 0);

        // safetyquiz_answer_2
        const safetyquiz_answer_2 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/answers/q1a2/up");
        safetyquiz_answer_2.setOrigin(0, 0);

        // safetyquiz_answer_3
        const safetyquiz_answer_3 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/answers/q1a3/up");
        safetyquiz_answer_3.setOrigin(0, 0);

        // safetyquiz_answer_4
        const safetyquiz_answer_4 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/answers/q1a4/up");
        safetyquiz_answer_4.setOrigin(0, 0);

        // safetyquiz_progress_track
        const safetyquiz_progress_track = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/track1");
        safetyquiz_progress_track.setOrigin(0, 0);

        // safetyquiz_progress_dot_1
        const safetyquiz_progress_dot_1 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot1_number");
        safetyquiz_progress_dot_1.setOrigin(0, 0);

        // safetyquiz_progress_dot_2
        const safetyquiz_progress_dot_2 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot2_number");
        safetyquiz_progress_dot_2.setOrigin(0, 0);

        // safetyquiz_progress_dot_3
        const safetyquiz_progress_dot_3 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot3_number");
        safetyquiz_progress_dot_3.setOrigin(0, 0);

        // safetyquiz_progress_dot_4
        const safetyquiz_progress_dot_4 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot4_number");
        safetyquiz_progress_dot_4.setOrigin(0, 0);

        // safetyquiz_progress_dot_5
        const safetyquiz_progress_dot_5 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot5_number");
        safetyquiz_progress_dot_5.setOrigin(0, 0);

        // safetyquiz_progress_dot_6
        const safetyquiz_progress_dot_6 = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/progress/dot6_number");
        safetyquiz_progress_dot_6.setOrigin(0, 0);

        // safetyquiz_big_puffle
        const safetyquiz_big_puffle = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/bigPuffle/0001");
        safetyquiz_big_puffle.setOrigin(0, 0);

        // safetyquiz_try_quiz_button
        const safetyquiz_try_quiz_button = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/tryQuizBtn/Up");
        safetyquiz_try_quiz_button.setOrigin(0, 0);

        // safetyquiz_mod_info_button
        const safetyquiz_mod_info_button = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/modInfoBtn/Up");
        safetyquiz_mod_info_button.setOrigin(0, 0);

        // safetyquiz_reward
        const safetyquiz_reward = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/reward/0001");
        safetyquiz_reward.setOrigin(0, 0);

        // safetyquiz_collect_button
        const safetyquiz_collect_button = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/collectBtn/Up");
        safetyquiz_collect_button.setOrigin(0, 0);

        // safetyquiz_done_button
        const safetyquiz_done_button = this.add.sprite(0, 0, "safetyquiz", "safetyquiz/doneBtn/Up");
        safetyquiz_done_button.setOrigin(0, 0);

        // safetyquiz_close_button
        const safetyquiz_close_button = this.add.image(1405, 55, "moderator", "moderator/close");
        safetyquiz_close_button.setOrigin(0, 0);

        // Setting instances starts here
        this.safetyquiz_quiz_reward = safetyquiz_quiz_reward;
        this.safetyquiz_puffle = safetyquiz_puffle;
        this.safetyquiz_question = safetyquiz_question;
        this.safetyquiz_progress_track = safetyquiz_progress_track;
        this.safetyquiz_big_puffle = safetyquiz_big_puffle;
        this.safetyquiz_reward = safetyquiz_reward;
        this.safetyquiz_collect_button = safetyquiz_collect_button;
        this.safetyquiz_done_button = safetyquiz_done_button;

        this.answers.push(safetyquiz_answer_1);
        this.answers.push(safetyquiz_answer_2);
        this.answers.push(safetyquiz_answer_3);
        this.answers.push(safetyquiz_answer_4);

        this.dots.push(safetyquiz_progress_dot_1);
        this.dots.push(safetyquiz_progress_dot_2);
        this.dots.push(safetyquiz_progress_dot_3);
        this.dots.push(safetyquiz_progress_dot_4);
        this.dots.push(safetyquiz_progress_dot_5);
        this.dots.push(safetyquiz_progress_dot_6);

        this.progress.push(safetyquiz_progress_track);
        this.progress.push(...this.dots);

        this.screens["intro"] = [safetyquiz_intro, safetyquiz_intro_quiz_button];
        this.screens["quiz"] = [safetyquiz_quiz, safetyquiz_quiz_reward, safetyquiz_puffle, safetyquiz_question, ...this.answers];
        this.screens["tryagain"] = [safetyquiz_tryagain, safetyquiz_big_puffle, safetyquiz_try_quiz_button, safetyquiz_mod_info_button];
        this.screens["congrats"] = [safetyquiz_congrats, safetyquiz_reward, safetyquiz_collect_button, safetyquiz_done_button];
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
        safetyquiz_blocker.setInteractive();
        safetyquiz_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_intro_quiz_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_try_quiz_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_mod_info_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_collect_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_done_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_answer_1.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_answer_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_answer_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
        safetyquiz_answer_4.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        safetyquiz_close_button.on("pointerup", () => {
            this.audioManager.play("safetyquiz_close");
            this.time.delayedCall(300, () => {
                this.sceneManager.stop(SCENE_INTERFACE_SAFETY_QUIZ);
            });
        });

        safetyquiz_intro_quiz_button.on("pointerover", () => {
            safetyquiz_intro_quiz_button.setFrame("safetyquiz/introQuizBtn/Over");
        });

        safetyquiz_intro_quiz_button.on("pointerout", () => {
            safetyquiz_intro_quiz_button.setFrame("safetyquiz/introQuizBtn/Up");
        });

        safetyquiz_intro_quiz_button.on("pointerdown", () => {
            safetyquiz_intro_quiz_button.setFrame("safetyquiz/introQuizBtn/Down");
        });

        safetyquiz_try_quiz_button.on("pointerover", () => {
            safetyquiz_try_quiz_button.setFrame("safetyquiz/tryQuizBtn/Over");
        });

        safetyquiz_try_quiz_button.on("pointerout", () => {
            safetyquiz_try_quiz_button.setFrame("safetyquiz/tryQuizBtn/Up");
        });

        safetyquiz_try_quiz_button.on("pointerdown", () => {
            safetyquiz_try_quiz_button.setFrame("safetyquiz/tryQuizBtn/Down");
        });

        safetyquiz_mod_info_button.on("pointerover", () => {
            safetyquiz_mod_info_button.setFrame("safetyquiz/modInfoBtn/Over");
        });

        safetyquiz_mod_info_button.on("pointerout", () => {
            safetyquiz_mod_info_button.setFrame("safetyquiz/modInfoBtn/Up");
        });

        safetyquiz_mod_info_button.on("pointerdown", () => {
            safetyquiz_mod_info_button.setFrame("safetyquiz/modInfoBtn/Down");
        });

        safetyquiz_collect_button.on("pointerover", () => {
            safetyquiz_collect_button.setFrame("safetyquiz/collectBtn/Over");
        });

        safetyquiz_collect_button.on("pointerout", () => {
            safetyquiz_collect_button.setFrame("safetyquiz/collectBtn/Up");
        });

        safetyquiz_collect_button.on("pointerdown", () => {
            safetyquiz_collect_button.setFrame("safetyquiz/collectBtn/Down");
        });

        safetyquiz_done_button.on("pointerover", () => {
            safetyquiz_done_button.setFrame("safetyquiz/doneBtn/Over");
        });

        safetyquiz_done_button.on("pointerout", () => {
            safetyquiz_done_button.setFrame("safetyquiz/doneBtn/Up");
        });

        safetyquiz_done_button.on("pointerdown", () => {
            safetyquiz_done_button.setFrame("safetyquiz/doneBtn/Down");
        });

        safetyquiz_intro_quiz_button.on("pointerup", () => {
            safetyquiz_intro_quiz_button.setFrame("safetyquiz/introQuizBtn/Up");
            startQuiz(this);
        });

        safetyquiz_try_quiz_button.on("pointerup", () => {
            safetyquiz_try_quiz_button.setFrame("safetyquiz/tryQuizBtn/Up");
            startQuiz(this);
        });

        safetyquiz_mod_info_button.on("pointerup", () => {
            openModeratorInfo(this);
        });

        safetyquiz_collect_button.on("pointerup", () => {
            safetyquiz_collect_button.setFrame("safetyquiz/collectBtn/Up");
            collectReward(this);
        });

        safetyquiz_done_button.on("pointerup", () => {
            openModeratorInfo(this);
        });

        safetyquiz_answer_1.on("pointerup", () => {
            answerQuestion(this, 1);
        });

        safetyquiz_answer_2.on("pointerup", () => {
            answerQuestion(this, 2);
        });

        safetyquiz_answer_3.on("pointerup", () => {
            answerQuestion(this, 3);
        });

        safetyquiz_answer_4.on("pointerup", () => {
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
