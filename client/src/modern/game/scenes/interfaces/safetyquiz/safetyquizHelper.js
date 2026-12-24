import { sendSafetyQuizPacket } from "../../../../network/packets/quests/safetyQuizPacket";
import { SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_SAFETY_QUIZ } from "../../sceneNames";

const QUESTIONS = {
    1: { answers: 4, correctAnswer: 3 },
    2: { answers: 4, correctAnswer: 3 },
    3: { answers: 2, correctAnswer: 1 },
    4: { answers: 4, correctAnswer: 4 },
    5: { answers: 2, correctAnswer: 1 },
    6: { answers: 4, correctAnswer: 2 }
};

const TOTAL_QUESTIONS = Object.keys(QUESTIONS).length;
const NEXT_QUESTION_DELAY = 2000;

const PROGRESS_OFFSETS = {
    quiz: { x: 0, y: 0 },
    tryagain: { x: -60, y: -58 },
    congrats: { x: -340, y: -100 }
};

let hasSafetyQuizReward = false;

export function getHasSafetyQuizReward() {
    return hasSafetyQuizReward;
}

export function setSafetyQuizReward(collected) {
    hasSafetyQuizReward = collected;
}

export function showScreen(scene, name) {
    for(const [screen, objects] of Object.entries(scene.screens)) {
        for(const object of objects) {
            object.visible = screen == name;
        }
    }

    if(PROGRESS_OFFSETS[name] == null) {
        for(const object of scene.progress) {
            object.visible = false;
        }

        return;
    }

    const { x, y } = PROGRESS_OFFSETS[name];
    for(const object of scene.progress) {
        object.visible = true;
        object.setPosition(x, y);
    }
}

export function startQuiz(scene) {
    showScreen(scene, "quiz");
    scene.currentQuestion = 0;
    scene.allCorrect = true;
    scene.pickedAnswers = [];

    for(let i = 1; i <= TOTAL_QUESTIONS; i++) {
        scene.dots[i - 1].setFrame("safetyquiz/progress/dot" + i + "_number");
    }

    nextQuestion(scene);
}

function nextQuestion(scene) {
    scene.currentQuestion = scene.currentQuestion + 1;
    if(scene.currentQuestion > TOTAL_QUESTIONS) {
        finishQuiz(scene);
        return;
    }

    const question = scene.currentQuestion;
    scene.safetyquiz_progress_track.setFrame("safetyquiz/progress/track" + question);
    scene.safetyquiz_question.setFrame("safetyquiz/question" + question);
    scene.safetyquiz_puffle.play("safetyquiz_puffle_thinking_play");

    for(let i = 1; i <= 4; i++) {
        const answer = scene.answers[i - 1];
        if(i > QUESTIONS[question].answers) {
            answer.visible = false;
            continue;
        }

        answer.visible = true;
        answer.setFrame("safetyquiz/answers/q" + question + "a" + i + "/up");
        answer.input.enabled = true;
    }
}

export function answerQuestion(scene, number) {
    const question = scene.currentQuestion;
    const answer = scene.answers[number - 1];
    const dot = scene.dots[question - 1];
    scene.pickedAnswers.push(number);

    for(const other of scene.answers) {
        other.input.enabled = false;
    }

    if(number == QUESTIONS[question].correctAnswer) {
        scene.audioManager.play("safetyquiz_correctAnswer");
        answer.setFrame("safetyquiz/answers/q" + question + "a" + number + "/correct");
        scene.safetyquiz_puffle.play("safetyquiz_puffle_correct_play");
        dot.setFrame("safetyquiz/progress/dot" + question + "_correct");
    }

    if(number != QUESTIONS[question].correctAnswer) {
        scene.audioManager.play("safetyquiz_wrongAnswer");
        answer.setFrame("safetyquiz/answers/q" + question + "a" + number + "/wrong");
        scene.safetyquiz_puffle.play("safetyquiz_puffle_wrong_play");
        dot.setFrame("safetyquiz/progress/dot" + question + "_wrong");
        scene.allCorrect = false;
    }

    scene.nextQuestionTimer = scene.time.delayedCall(NEXT_QUESTION_DELAY, () => {
        nextQuestion(scene);
    });
}

function finishQuiz(scene) {
    scene.safetyquiz_progress_track.setFrame("safetyquiz/progress/track" + TOTAL_QUESTIONS);

    if(scene.allCorrect) {
        showScreen(scene, "congrats");
        scene.dots[TOTAL_QUESTIONS - 1].setFrame("safetyquiz/progress/dot6_congrats");
        scene.safetyquiz_reward.play("safetyquiz_reward_play");
        showRewardButton(scene, hasSafetyQuizReward ? "done" : "collect");
        return;
    }

    showScreen(scene, "tryagain");
    scene.dots[TOTAL_QUESTIONS - 1].setFrame("safetyquiz/progress/dot6_tryagain");
    scene.safetyquiz_big_puffle.play("safetyquiz_big_puffle_blink_play");
}

function showRewardButton(scene, name) {
    scene.safetyquiz_collect_button.visible = name == "collect";
    scene.safetyquiz_done_button.visible = name == "done";
}

export function collectReward(scene) {
    hasSafetyQuizReward = true;
    sendSafetyQuizPacket(true, scene.pickedAnswers);
    scene.safetyquiz_reward.stop();
    scene.safetyquiz_reward.setFrame("safetyquiz/rewardCheck");
    showRewardButton(scene, "done");
}

export function openModeratorInfo(scene) {
    scene.sceneManager.stop(SCENE_INTERFACE_SAFETY_QUIZ);
    scene.sceneManager.launch(SCENE_INTERFACE_MODERATOR);
}
