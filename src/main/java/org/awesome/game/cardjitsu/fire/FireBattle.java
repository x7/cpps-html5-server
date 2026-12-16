package org.awesome.game.cardjitsu.fire;

import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardRules;

import java.util.ArrayList;
import java.util.List;

public class FireBattle {
    private static final String TRUMP = "bt";
    private static final String CARD_JITSU = "be";
    private static final String LOST = "lost";
    private static final String TIED = "tied";
    private static final String WON = "won";
    private static final String WON_ENERGY = "wonEnergy";

    private final String type;
    private final List<FirePlayer> players;
    private final String trump;
    private final List<String> results = new ArrayList<>();
    private String winningElement;

    private FireBattle(String type, List<FirePlayer> players, String trump) {
        this.type = type;
        this.players = players;
        this.trump = trump;
        this.winningElement = trump;
    }

    public static FireBattle createTrump(List<FirePlayer> players, String trump) {
        return new FireBattle(TRUMP, players, trump);
    }

    public static FireBattle createCardJitsu(FirePlayer player, FirePlayer opponent) {
        return new FireBattle(CARD_JITSU, List.of(player, opponent), null);
    }

    public String type() {
        return type;
    }

    public List<FirePlayer> players() {
        return players;
    }

    public String trump() {
        return trump;
    }

    public List<String> results() {
        return results;
    }

    public String winningElement() {
        return winningElement;
    }

    public List<Integer> getSeats() {
        return players.stream().map(FirePlayer::seat).toList();
    }

    public boolean isWaitingFor(FirePlayer player) {
        return players.contains(player) && player.pickedCard() == null;
    }

    public boolean isEveryCardPicked() {
        return players.stream().noneMatch(this::isWaitingFor);
    }

    public boolean beats(Card card, Card otherCard) {
        if(trump != null) {
            return card.element().equals(trump) && card.value() >= otherCard.value();
        }

        return findWinner(card, otherCard) == 0;
    }

    public void resolve() {
        if(trump != null) {
            resolveTrump();
            return;
        }

        resolveCardJitsu();
    }

    private void resolveTrump() {
        int highestValue = players.stream().mapToInt(this::getTrumpValue).max().orElse(0);
        boolean tied = players.stream().filter(player -> getTrumpValue(player) == highestValue).count() > 1;

        for(FirePlayer player : players) {
            int value = getTrumpValue(player);
            if(value == 0 || value < highestValue) {
                addResult(player, LOST);
                continue;
            }

            addResult(player, tied ? TIED : WON);
        }
    }

    private int getTrumpValue(FirePlayer player) {
        Card card = player.pickedCard().card();

        return card.element().equals(trump) ? card.value() : 0;
    }

    private void resolveCardJitsu() {
        int winner = findWinner(players.get(0).pickedCard().card(), players.get(1).pickedCard().card());
        winningElement = players.get(Math.max(winner, 0)).pickedCard().card().element();

        for(int index = 0; index < players.size(); index++) {
            if(winner < 0) {
                addResult(players.get(index), TIED);
                continue;
            }

            addResult(players.get(index), index == winner ? WON_ENERGY : LOST);
        }
    }

    private static int findWinner(Card card, Card otherCard) {
        return CardRules.findWinner(new String[] { card.element(), otherCard.element() }, new int[] { card.value(), otherCard.value() }, false);
    }

    private void addResult(FirePlayer player, String result) {
        results.add(result);
        if(result.equals(LOST)) {
            player.addEnergy(-1);
        }

        if(result.equals(WON_ENERGY)) {
            player.addEnergy(1);
        }
    }
}
