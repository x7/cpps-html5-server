import Phaser from "phaser";
import tourGuideData from "../../../gamedata/closeups/tourGuide.json";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { SCENE_CLOSEUP_TOUR_GUIDE } from "../../sceneNames";
import { buyItem } from "../../prompt/buyItemHelper";

const TOUR_GUIDE_HAT = 428;

// TODO: read this from the player's inventory once the server sends it
let hasTourGuideHat = false;

function getStartScreen() {
    if(hasTourGuideHat) {
        return "already";
    }

    if(ClientPenguin.getClient().getAge() < tourGuideData.minimumAge) {
        return "tooYoung";
    }

    return "intro";
}

function getResultScreen(scene) {
    if(scene.correctAnswers >= tourGuideData.passingScore) {
        return "success";
    }

    return "failure";
}

export function openApplication(scene) {
    showScreen(scene, getStartScreen());
}

export function showScreen(scene, name) {
    const screen = tourGuideData.screens[name];
    scene.screen = name;
    scene.posterGroup.visible = name === "poster";
    scene.cardGroup.visible = name !== "poster";
    scene.messageGroup.visible = name !== "poster" && name !== "quiz";
    scene.quizGroup.visible = name === "quiz";
    if(screen == null) {
        return;
    }

    const age = ClientPenguin.getClient().getAge();
    scene.titleText.setText(screen.title);
    scene.bodyText.setText(screen.text.replace("{age}", age));
    scene.actionLabel.setText(screen.button);
}

function startQuiz(scene) {
    const questions = Phaser.Utils.Array.Shuffle(tourGuideData.questions.slice());
    scene.questions = questions.slice(0, tourGuideData.questionsPerQuiz);
    scene.questionIndex = 0;
    scene.correctAnswers = 0;

    showScreen(scene, "quiz");
    showQuestion(scene);
}

function showQuestion(scene) {
    const question = scene.questions[scene.questionIndex];
    scene.questionText.setText(question.question);
    scene.progressText.setText(`Question ${scene.questionIndex + 1} of ${tourGuideData.questionsPerQuiz}`);

    for(let i = 0; i < scene.answerLabels.length; i++) {
        scene.answerLabels[i].setText(question.choices[i]);
    }
}

export function answerQuestion(scene, choice) {
    if(choice === scene.questions[scene.questionIndex].answer) {
        scene.correctAnswers += 1;
    }

    scene.questionIndex += 1;
    if(scene.questionIndex >= tourGuideData.questionsPerQuiz) {
        showScreen(scene, getResultScreen(scene));
        return;
    }

    showQuestion(scene);
}

export function clickActionButton(scene) {
    if(scene.screen === "intro") {
        startQuiz(scene);
        return;
    }

    scene.sceneManager.stop(SCENE_CLOSEUP_TOUR_GUIDE);
    if(scene.screen === "success") {
        hasTourGuideHat = true;
        buyItem(TOUR_GUIDE_HAT);
    }
}
