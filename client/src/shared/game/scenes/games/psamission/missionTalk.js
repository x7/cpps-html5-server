export class MissionTalk {
    constructor(game) {
        this.game = game;
        this.havingConv = false;
        this.lockConv = false;
        this.onPhone = false;
        this.endConv = false;
        this.character = null;
        this.lines = [];
        this.linePos = 0;
        this.responses = [];
    }

    get speech() {
        const { speech, phoneMessage } = this.game.shell;

        return this.onPhone ? phoneMessage : speech;
    }

    startDialog(character, lineNumber, onPhone = false) {
        const game = this.game;
        if(game.mission.emptyHandToTalk && !game.emptyHanded) {
            game.showMessage("misc", "message8");
            return;
        }

        game.invOn = false;
        game.codeOn = false;
        game.scrollable = false;
        game.shell.blocker.visible = true;
        game.shell.spyPhone.close();
        game.shell.cursor.show("none");
        this.startLine(character, lineNumber, onPhone);
    }

    startLine(character, lineNumber, onPhone = false) {
        const line = this.game.mission.dialog[character][lineNumber - 1];
        this.lockConv = false;
        this.onPhone = onPhone;
        this.character = character;
        this.responses = line.response ?? [];
        this.endConv = line.response == null;
        this.say(line.speak, line);
    }

    say(text, { frame, endFrame, bubble, goTo, nextLine, nextCharacter = this.character }) {
        this.lines = text.split("|");
        this.linePos = 0;
        this.bubbles = [].concat(bubble);
        this.frames = [].concat(frame);
        this.goTo = goTo;
        this.nextLine = nextLine;
        this.nextCharacter = nextCharacter;
        this.endFrame = endFrame;
        this.game.lastFrames[this.character] = endFrame;
        this.showLine();
    }

    showLine() {
        const shell = this.game.shell;
        this.havingConv = true;
        shell.messageBox.hide();
        shell.questions.hide();
        this.speech.show(this.lines[this.linePos], this.bubbles[this.linePos] ?? this.bubbles[0]);
        this.game.room?.gotoCharacter(this.character, this.frames[this.linePos]);
        this.linePos++;
    }

    advance() {
        if(this.lockConv || !this.havingConv) {
            return;
        }

        this.speech.hide();
        if(this.linePos >= this.lines.length) {
            this.endSpeech();
            return;
        }

        this.showLine();
    }

    endSpeech() {
        const game = this.game;
        if(this.nextLine != null) {
            this.startLine(this.nextCharacter, this.nextLine, this.onPhone);
            return;
        }

        if(!this.endConv) {
            game.shell.questions.showList(this.responses);
            game.room?.gotoCharacter(this.character, this.endFrame);

            return;
        }

        this.stop();
        game.lockControls(false);
        game.room?.gotoCharacter(this.character, this.endFrame);
        if(this.goTo != null) {
            game.goToRoom(this.goTo);
        }
    }

    stop() {
        this.speech.hide();
        this.endConv = false;
        this.havingConv = false;
    }

    pickQuestion(response) {
        if(response.gameVar != null) {
            this.game.state[response.gameVar] = response.gameValue ?? true;
        }

        if(typeof response.answer === "number") {
            this.startDialog(this.character, response.answer, this.onPhone);
            return;
        }

        if(response.askOnce) {
            this.responses = this.responses.filter((entry) => entry !== response);
        }

        this.endConv = !response.keepTalking;
        this.say(response.answer, response);
    }

    tick() {
        if(!this.havingConv) {
            return;
        }

        const anchor = this.game.room?.anchorOf(this.character);
        if(anchor != null) {
            this.speech.follow(anchor);
        }
    }
}
