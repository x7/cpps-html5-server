import { MissionInventory } from "../missionInventory.js";
import { MissionMap } from "../missionMap.js";
import { MissionQuestions } from "../missionQuestions.js";

export class Mission1Map extends MissionMap {
    createPlaces() {
        const game = this.game;
        this.addPlace("tallMountainButton", [692, 90], [689, 85], () => game.goToRoom("tallmountain"));
        this.addPlace("icebergButton", [1135, 153], [1130, 145], () => game.goToRoom("iceberg"));
        this.addPlace("petShopButton", [851, 289], [852, 290], () => game.goToRoom("petshop", -50));
        this.addPlace("iceRinkButton", [576, 285], [569, 274], () => game.goToRoom("icerink", -50));
        this.addPlace("auntArcticButton", [739, 466], [730, 488], () => game.goToRoom("auntarctic", -50));
        this.addPlace("sportShopButton", [420, 213], [407, 202], () => game.goToRoom("sportshop", -50));
        this.addPlace("mountainButton", [402, 103], [393, 92], () => game.goToRoom("mountain", -450));
        this.addPlace("closeButton", [1237, 70], [1241, 73], () => this.close());
    }

    mapLocked() {
        return needsToMeetAunt(this.game);
    }
}

export class Mission1Inventory extends MissionInventory {
    phoneLocked() {
        return needsToMeetAunt(this.game);
    }
}

function needsToMeetAunt(game) {
    if(game.state.auntConvo1) {
        return false;
    }

    game.showMessage("auntarctic", "message1");

    return true;
}

export class Mission1Questions extends MissionQuestions {
    createPages() {
        return {
            answer: this.createPage(() => this.createSocksPage()),
            foundPuffle: this.createPage(() => this.createPuffleButton("puffleButton", "Hey, you must be one of Aunt Arctic's missing puffles.", false)),
            savePuffles: this.createPage(() => this.createPuffleButton("puffleSaveButton", "Come, puffles. Let's go back to Aunt Arctic's igloo.", true))
        };
    }

    createSocksPage() {
        this.createButton("answerButton", [24, 79], [22, 77], () => this.submitAnswer());
        this.label(33, 85, "This is my answer!");

        // answerText
        this.addText(24, -20, "Answer:", { font: "BurbankSmallBlack", size: 56, color: "#ffffff", align: "right", width: 1124 });
        this.createAnswerBox(1166, -28, 170, 78, 56);
    }

    createPuffleButton(frame, label, saved) {
        this.createButton(frame, [24, -37], [22, -39], () => this.continueScene(saved));
        this.label(34, -28, label);
    }

    submitAnswer() {
        const game = this.game;
        game.lockControls(false);
        this.close();
        if(Number(this.answerField.text) !== game.state.socksAmount) {
            game.talk.startDialog("g", 4);
            return;
        }

        game.state.spyCanGetGadgets = true;
        game.room.gotoCharacter("g", "introducing");
        game.room.scrollTo(-100);
    }

    continueScene(saved) {
        this.close();
        if(saved) {
            this.game.state.savedPuffles = true;
            this.game.state.auntArcticMode = 2;
        }

        this.game.room.continueScene?.();
    }
}
