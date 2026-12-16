package org.awesome.game.cardjitsu;

public record DealtCard(int id, Card card) {
    public String toData() {
        return id + "|" + card.id() + "|" + card.element() + "|" + card.value() + "|" + card.color() + "|" + card.power();
    }

    public String toHiddenData() {
        return id + "|0|s|0|b|0";
    }
}
