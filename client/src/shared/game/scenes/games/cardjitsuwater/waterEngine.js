import { loadGroups, stopMusic } from "../movie/movieGameHelper.js";
import { WaterBoard } from "./waterBoard.js";
import { WaterBridge } from "./waterBridge.js";
import { WaterHand } from "./waterCards.js";
import { WaterDialogs } from "./waterDialogs.js";
import { WaterPlayer } from "./waterPlayer.js";

export class WaterEngine {
    constructor(scene, root) {
        this.scene = scene;
        this.players = [];
        this.localPlayer = null;
        this.place = 0;
        this.winner = null;
        this.award = null;
        this.facesSensei = false;
        this.isOver = false;

        root.attach("lib_background", "background", 1);
        this.board = new WaterBoard(this, root.createEmpty("stones", 2));
        this.bridge = new WaterBridge(this, root.attach("lib_bridge", "bridge", 3));
        this.poofs = root.createEmpty("poofs", 4);
        this.jumpers = root.createEmpty("jumpers", 5);
        root.attach("lib_foreground", "foreground", 6);
        this.hand = new WaterHand(this, root.createEmpty("cards", 7));
        this.dialogs = new WaterDialogs(this, root.attach("uiDialogManager", "dialogs", 8));
        this.addCloseButton(root);
        this.dialogs.showStart();
    }

    addCloseButton(root) {
        const button = root.attach("lib_btn_close", "closeButton", 9);
        button.setPosition(750 - button.width, 20);
        button.onRelease = () => this.scene.closeGame();
    }

    receive(packet) {
        const handlers = {
            board: () => this.setup(packet),
            countdown: () => this.dialogs.showSeconds(packet.seconds),
            start: () => this.start(packet.players),
            row: () => this.addRow(packet.cells),
            card: () => this.hand.add(packet.card),
            throw: () => this.throwElement(packet),
            fizzle: () => this.fizzle(packet.cell),
            jump: () => this.players[packet.seat].jumpTo(this.board.getCell(packet.cell)),
            fall: () => this.dropPlayer(packet),
            gong: () => this.ringGong(packet),
            award: () => {
                this.award = packet;
            },
            close: () => this.dialogs.showEveryoneLeft()
        };

        if(!this.isOver) {
            handlers[packet.type]();
        }
    }

    setup({ rows, hand }) {
        this.board.build(rows);
        this.hand.deal(hand);
    }

    start(players) {
        this.dialogs.close();
        for(const info of players) {
            this.players[info.seat] = new WaterPlayer(this, info);
        }

        this.localPlayer = this.players[this.scene.seat];
        this.facesSensei = players.some((player) => player.sensei);
        this.board.isMoving = true;
        this.hand.isMoving = true;
        this.bridge.launch(this.board.getLaunchingCells());
        this.openStones();

        // the wave art is big, so it loads while everyone is still far from the gong
        loadGroups(this.scene, ["wave"]);
    }

    update() {
        for(const player of this.players) {
            player?.update();
        }

        if(this.isOver) {
            return;
        }

        this.board.update();
        this.bridge.update(this.board.progress);
        this.hand.update();
    }

    addRow(cells) {
        this.board.addRow(cells);
        this.bridge.launch(this.board.getLaunchingCells());
        this.openStones();
    }

    openStones() {
        const { jump, hasFallen, cell } = this.localPlayer;
        if(jump == null && !hasFallen && this.winner == null) {
            this.board.openAround(cell);
            return;
        }

        this.board.close();
    }

    onCardSelected(card) {
        this.scene.sendMove("card", card.id);
        this.localPlayer?.summon(card.atr);
    }

    onCardLost() {
        this.localPlayer.unsummon();
    }

    onCellClick(cell) {
        const card = this.hand.selected;
        if(card != null && !cell.isEmpty) {
            if(cell.accepts(card.atr)) {
                this.hand.useSelected();
            }

            this.scene.sendMove("throw", cell.id);
        }

        this.scene.sendMove("jump", cell.id);
    }

    throwElement({ seat, element, cell, cells }) {
        this.players[seat].throwElement(element);
        this.board.changeCells(cell, element, cells);
        this.openStones();
    }

    fizzle(cellId) {
        const cell = this.board.getCell(cellId);
        if(cell != null) {
            this.showPoof(cell, "poof_same");
        }
    }

    showPoof(cell, name) {
        const { x, y } = cell.getPlace();
        const poof = this.poofs.attach("lib_cellEffectPoofs", "poof", this.poofs.nextLayer);
        poof.setPosition(x, y);
        poof.child(name).gotoAndPlay(2);
    }

    dropPlayer({ seat, place }) {
        const player = this.players[seat];
        player.fall();
        if(player.isLocal) {
            this.place = place;
            this.lock();
        }
    }

    ringGong({ seat, place }) {
        this.place = place;
        this.winner = this.players[seat];
        this.lock();
        this.board.isMoving = false;
        this.bridge.stop();
        this.winner.ringGong();
    }

    onGongReached() {
        stopMusic(this.scene);
    }

    onRowGone() {
        this.players = this.players.map((player) => player?.hasFallen ? null : player);
        if(this.localPlayer.hasFallen) {
            this.finish();
        }
    }

    lock() {
        this.hand.lock();
        this.board.close();
    }

    washRow(index) {
        this.board.washRow(index);
        if(index === 2) {
            this.bridge.hideLaunchers();
        }
    }

    getResult() {
        return {
            place: this.place,
            rangGong: this.winner === this.localPlayer,
            lostToSensei: this.facesSensei && this.place !== 1
        };
    }

    finish() {
        this.isOver = true;
        this.dialogs.showResult();
    }
}
