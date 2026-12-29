import { TOUR_GUIDE_HAT } from '../../../../../shared/game/penguin/tourGuide.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { buyItem } from '../../prompt/buyItemHelper.js';
import { getOpenScene } from '../../sceneHelper.js';
import { SCENE_FORM_TOUR_GUIDE } from '../../sceneNames.js';

const MINIMUM_AGE = 45;
const TOTAL_QUESTIONS = 8;
const PASSING_SCORE = 7;

const ACTIONS = {
    start: startQuiz,
    tooYoung: closeForm,
    already: closeForm,
    failure: closeForm,
    success: claimHat
};

export function getStartScreen() {
    const client = ClientPenguin.getClient();
    if(client.ownsItem(TOUR_GUIDE_HAT)) {
        return "already";
    }

    if(client.getAge() < MINIMUM_AGE) {
        return "tooYoung";
    }

    return "start";
}

export function refreshTourForm() {
    const scene = getOpenScene(SCENE_FORM_TOUR_GUIDE);
    if(scene?.screen === "start") {
        showScreen(scene, getStartScreen());
    }
}

export function showScreen(scene, screen) {
    scene.screen = screen;
    scene.textImage.setFrame(`text/${screen}`);
    scene.textImage.setVisible(true);
    scene.actionButton.setVisible(true);
    scene.quizGroup.setVisible(false);
    scene.messageText.setText("");

    if(screen === "tooYoung") {
        scene.messageText.setText(`Your penguin is ${ClientPenguin.getClient().getAge()} days old.`);
    }
}

export function clickActionButton(scene) {
    ACTIONS[scene.screen](scene);
}

function startQuiz(scene) {
    scene.screen = "quiz";
    scene.correct = 0;
    scene.answered = [];
    scene.textImage.setVisible(false);
    scene.actionButton.setVisible(false);
    scene.quizGroup.setVisible(true);
    showQuestion(scene, pickQuestion(scene));
}

function pickQuestion(scene) {
    const left = [];
    for(let index = 1; index <= scene.quizData.length; index++) {
        if(!scene.answered.includes(index)) {
            left.push(index);
        }
    }

    return left[Math.floor(Math.random() * left.length)];
}

function showQuestion(scene, question) {
    const answers = scene.quizData[question - 1];
    scene.question = question;
    scene.questionImage.setFrame(`quiz/${question}`);

    scene.answerButtons.forEach((button, index) => {
        const answer = answers[index];
        button.setVisible(answer != null);
        if(answer == null) {
            return;
        }

        button.setFrame("button");
        button.y = scene.quizTop + answer.y * 2;
    });
}

export function answerQuestion(scene, index) {
    if(scene.quizData[scene.question - 1][index].correct) {
        scene.correct++;
    }

    scene.answered.push(scene.question);
    if(scene.answered.length < TOTAL_QUESTIONS) {
        showQuestion(scene, pickQuestion(scene));
        return;
    }

    showScreen(scene, scene.correct >= PASSING_SCORE ? "success" : "failure");
}

function closeForm(scene) {
    scene.sceneManager.stop(SCENE_FORM_TOUR_GUIDE);
}

function claimHat(scene) {
    closeForm(scene);
    buyItem(TOUR_GUIDE_HAT);
}
