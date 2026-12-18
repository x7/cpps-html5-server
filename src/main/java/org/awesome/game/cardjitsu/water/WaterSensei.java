package org.awesome.game.cardjitsu.water;

import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardRules;

import java.util.List;

public class WaterSensei {
    private final WaterGame game;
    private final WaterBoard board;
    private final WaterPlayer player;
    private WaterCell target;

    public WaterSensei(WaterGame game, WaterBoard board, WaterPlayer player) {
        this.game = game;
        this.board = board;
        this.player = player;
    }

    public void act() {
        if(target == null || target.isOccupied()) {
            target = chooseTarget();
        }

        if(target == null) {
            return;
        }

        if(!target.isEmpty()) {
            game.throwCard(player, pickWinningCard(target.element()), target);
        }

        if(target.isEmpty()) {
            game.jump(player, target);
        }
    }

    private WaterCell chooseTarget() {
        List<WaterCell> freeCells = board.getCellsAround(player.cell()).stream()
            .filter(cell -> cell.row() > player.cell().row() && !cell.isOccupied())
            .toList();
        List<WaterCell> emptyCells = freeCells.stream().filter(WaterCell::isEmpty).toList();
        if(freeCells.isEmpty()) {
            return null;
        }

        return WaterBoard.pickRandom(emptyCells.isEmpty() ? freeCells : emptyCells);
    }

    private static Card pickWinningCard(String element) {
        return WaterBoard.pickRandom(CardData.getAllCards().stream().filter(card -> CardRules.beats(card.element(), element)).toList());
    }
}
