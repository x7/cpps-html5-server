import { SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_SAFETY_QUIZ } from "../../sceneNames";

const TOTAL_QUESTIONS = 6;
const NUM_ANSWERS_PER_QUESTION = [4, 4, 2, 4, 2, 4];
const CORRECT_ANSWER_NUMBER = [3, 3, 1, 4, 1, 2];
const NEXT_QUESTION_DELAY = 2000;

// screen offsets for the progress bar, it moves between screens
const PROGRESS_OFFSETS = {
    "quiz": [0, 0],
    "tryagain": [-60, -58],
    "congrats": [-340, -100]
};

// TODO: comes from the server once the sweater can be collected
let hasSafetyQuizReward = false;

export function getHasSafetyQuizReward() {
    return hasSafetyQuizReward;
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

    const [x, y] = PROGRESS_OFFSETS[name];
    for(const object of scene.progress) {
        object.visible = true;
        object.setPosition(x, y);
    }
}

export function startQuiz(scene) {
    showScreen(scene, "quiz");
    scene.currentQuestion = 0;
    scene.allCorrect = true;

    for(let i = 1; i <= TOTAL_QUESTIONS; i++) {
        scene.dots[i - 1].setFrame("safetyquiz/progress/dot" + i + "_number");
    }

    nextQuestion(scene);
}

export function nextQuestion(scene) {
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
        if(i > NUM_ANSWERS_PER_QUESTION[question - 1]) {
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

    for(const other of scene.answers) {
        other.input.enabled = false;
    }

    if(number == CORRECT_ANSWER_NUMBER[question - 1]) {
        scene.audioManager.play("safetyquiz_correctAnswer");
        answer.setFrame("safetyquiz/answers/q" + question + "a" + number + "/correct");
        scene.safetyquiz_puffle.play("safetyquiz_puffle_correct_play");
        dot.setFrame("safetyquiz/progress/dot" + question + "_correct");
    }

    if(number != CORRECT_ANSWER_NUMBER[question - 1]) {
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

export function showRewardButton(scene, name) {
    scene.safetyquiz_collect_button.visible = name == "collect";
    scene.safetyquiz_done_button.visible = name == "done";
}

// TODO: send the safety sweater to the server
export function collectReward(scene) {
    hasSafetyQuizReward = true;
    scene.safetyquiz_reward.stop();
    scene.safetyquiz_reward.setFrame("safetyquiz/rewardCheck");
    showRewardButton(scene, "done");
}

export function openModeratorInfo(scene) {
    scene.sceneManager.stop(SCENE_INTERFACE_SAFETY_QUIZ);
    scene.sceneManager.launch(SCENE_INTERFACE_MODERATOR);
}
