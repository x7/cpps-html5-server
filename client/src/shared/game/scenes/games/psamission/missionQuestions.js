import { MissionLayer } from "./missionLayer.js";

const ROW_Y = [-36, 22, 80, 286];
const QUESTION_WIDTH = 1276;

export class MissionQuestions extends MissionLayer {
    create() {
        this.page = "list";

        // questionsBack
        this.add.image(6, -54, "questionsBack");

        this.rows = ROW_Y.map((y) => this.createRow(y));
        this.pages = this.createPages();
        this.container.visible = false;
    }

    createPages() {
        return {};
    }

    createRow(y) {
        const row = this.addContainer(24, y);
        this.target = row;

        // question
        this.add.image(-1, -1, "question/0001");
        this.createButton("questionButton", [-1, -1], [-2, -2], () => this.game.talk.pickQuestion(row.question), "pointerdown");
        row.qTxt = this.label(9, 8, "");
        this.target = null;
        row.visible = false;

        return row;
    }

    createPage(addContents) {
        const page = this.addContainer(0, 0);
        page.visible = false;
        this.target = page;
        addContents(page);
        this.target = null;

        return page;
    }

    createAnswerBox(x, y, width, height, size) {
        // answerBox
        const answerBox = this.scene.add.rectangle(x, y, width, height, 0xffffff);
        answerBox.setStrokeStyle(2, 0x000000);
        this.place(answerBox);

        // answerField
        this.answerField = this.addText(x, y, "", { font: "cpCCComicrazyBoldItal", size: size, align: "center", width: width });
    }

    createButton(frame, idle, over, onClick, event = "pointerup") {
        const button = this.addButton(frame, idle, over);
        button.on("pointerdown", () => this.playSound(this.game.mission.questionSound));
        button.on(event, onClick);
    }

    label(x, y, text) {
        return this.addText(x, y, text, { font: "cpCCComicrazyBoldItal", size: 24 });
    }

    showList(questions) {
        this.showPage("list");
        this.rows.forEach((row, idx) => {
            row.question = questions[idx];
            row.visible = row.question != null;
            row.qTxt.setText(questions[idx]?.question ?? "");
            row.qTxt.setScale(Math.min(1, QUESTION_WIDTH / row.qTxt.width));
        });

        this.container.visible = true;
    }

    open(name) {
        this.showPage(name);
        this.container.visible = true;
        if(name === "answer") {
            this.answerField.setText("");
        }
    }

    showPage(name) {
        this.page = name;
        for(const row of this.rows) {
            row.visible = name === "list" && row.question != null;
        }

        for(const [pageName, page] of Object.entries(this.pages)) {
            page.visible = pageName === name;
        }
    }

    hide() {
        this.container.visible = false;
    }

    close() {
        this.hide();
        this.showPage("list");
    }

    typeAnswer(event) {
        const field = this.answerField;
        if(!this.container.visible || this.page !== "answer") {
            return false;
        }

        if(event.keyCode === 8) {
            field.setText(field.text.slice(0, -1));
            return true;
        }

        if(event.key.length === 1 && field.text.length < this.game.mission.answerLimit) {
            field.setText(field.text + event.key);
        }

        return true;
    }
}
