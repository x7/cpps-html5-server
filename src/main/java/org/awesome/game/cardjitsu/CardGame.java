package org.awesome.game.cardjitsu;

import org.awesome.game.world.GameWorld;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

public class CardGame {
    private static final int HAND_SIZE = 5;
    private static final int BLACK_BELT = 9;
    private static final int LOWEST_WINS = 1;
    private static final int RAISE_OWN_VALUE = 2;
    private static final int LOWER_OTHER_VALUE = 3;
    // the animations between two rounds take longer than this
    private static final long SHORTEST_ROUND = 3000;
    private static final Map<Integer, String> BLOCKED_ELEMENTS = Map.of(13, "s", 14, "f", 15, "w");

    private final GameWorld world;
    private final CardPlayer[] players;
    private int[] valueBonus = new int[2];
    private int[] nextValueBonus = new int[2];
    private String[] blockedElements = new String[2];
    private String[] nextBlockedElements = new String[2];
    private int lowestWinsSeat = -1;
    private int nextLowestWinsSeat = -1;
    private int nextCardId = 1;
    private long roundStartedAt;
    private boolean started;
    private boolean over;

    public CardGame(GameWorld world, CardPlayer... players) {
        this.world = world;
        this.players = players;
    }

    public CardPlayer[] players() {
        return players;
    }

    public CardPlayer getPlayer(String username) {
        return players[0].username().equals(username) ? players[0] : players[1];
    }

    private CardPlayer getOpponent(CardPlayer player) {
        return players[1 - player.seat()];
    }

    public void ready(CardPlayer player) {
        player.setReady();
        send(player, Map.of("type", "join", "seat", player.seat(), "players", List.of(players[0].toMap(), players[1].toMap())));
        if(!started && players[0].isReady() && players[1].isReady()) {
            started = true;
            roundStartedAt = System.nanoTime();
            sendToBoth(Map.of("type", "start"));
        }
    }

    public void deal(CardPlayer player, int count) {
        if(!started || over) {
            return;
        }

        List<DealtCard> dealtCards = new ArrayList<>();
        while(dealtCards.size() < count && player.hand().size() < HAND_SIZE) {
            Card card = player.drawCard();
            if(card == null) {
                break;
            }

            DealtCard dealtCard = new DealtCard(nextCardId++, card);
            player.hand().put(dealtCard.id(), dealtCard);
            dealtCards.add(dealtCard);
        }

        CardPlayer opponent = getOpponent(player);
        send(player, createMove("deal", player.seat(), dealtCards.stream().map(DealtCard::toData).toList()));
        send(opponent, createMove("deal", player.seat(), dealtCards.stream().map(DealtCard::toHiddenData).toList()));
        if(opponent.isBot()) {
            deal(opponent, count);
        }
    }

    public void pick(CardPlayer player, int cardId) {
        DealtCard card = player.hand().get(cardId);
        if(!started || over || player.pickedCard() != null || card == null || !canPlay(player, card.card())) {
            return;
        }

        pickCard(player, card);
        CardPlayer opponent = getOpponent(player);
        if(opponent.isBot() && opponent.pickedCard() == null) {
            pickBotCard(opponent, player);
        }

        if(opponent.pickedCard() != null) {
            judgeRound();
        }
    }

    private void pickCard(CardPlayer player, DealtCard card) {
        player.pickCard(card.id());
        sendToBoth(createMove("pick", player.seat(), List.of(card.id())));
    }

    private boolean canPlay(CardPlayer player, Card card) {
        return !card.element().equals(blockedElements[player.seat()]);
    }

    public String findProblem(CardPlayer player, String instruction) {
        if(!started || over) {
            return null;
        }

        if(instruction.equals("death") && !isStuck(player)) {
            return "gave up with cards left to play";
        }

        long millis = AnimationWatch.getMillisSince(roundStartedAt);
        if(instruction.equals("pick") && millis < SHORTEST_ROUND) {
            return "picked a card " + millis + " ms into the round";
        }

        return null;
    }

    private boolean isStuck(CardPlayer player) {
        boolean hasCards = player.pickedCard() == null && !player.hand().isEmpty();

        return hasCards && player.hand().values().stream().noneMatch(card -> canPlay(player, card.card()));
    }

    public void suddenDeath(CardPlayer player) {
        if(started && !over) {
            finish(getOpponent(player).seat(), List.of());
        }
    }

    public void leave(CardPlayer player) {
        player.setLeft();
        if(!over) {
            over = true;
            send(getOpponent(player), Map.of("type", "close", "name", player.displayName()));
        }
    }

    private void pickBotCard(CardPlayer bot, CardPlayer player) {
        DealtCard card = player.rank() >= BLACK_BELT ? getRandomCard(bot) : getWinningCard(bot, player.pickedCard().card());
        if(card != null) {
            pickCard(bot, card);
        }
    }

    private DealtCard getWinningCard(CardPlayer bot, Card playerCard) {
        for(DealtCard card : bot.hand().values()) {
            if(winsRound(bot, card.card(), playerCard)) {
                return card;
            }
        }

        List<Card> cards = new ArrayList<>(CardData.getAllCards());
        Collections.shuffle(cards);
        for(Card card : cards) {
            if(card.power() == 0 && !bot.hand().isEmpty() && winsRound(bot, card, playerCard)) {
                int replacedId = bot.hand().keySet().iterator().next();
                bot.hand().put(replacedId, new DealtCard(replacedId, card));
                return bot.hand().get(replacedId);
            }
        }

        return getRandomCard(bot);
    }

    private DealtCard getRandomCard(CardPlayer bot) {
        List<DealtCard> hand = List.copyOf(bot.hand().values());
        List<DealtCard> playableCards = hand.stream().filter(card -> canPlay(bot, card.card())).toList();
        List<DealtCard> choices = playableCards.isEmpty() ? hand : playableCards;

        return choices.isEmpty() ? null : choices.get(ThreadLocalRandom.current().nextInt(choices.size()));
    }

    private boolean winsRound(CardPlayer bot, Card botCard, Card playerCard) {
        Card[] cards = bot.seat() == 0 ? new Card[] { botCard, playerCard } : new Card[] { playerCard, botCard };

        return canPlay(bot, botCard) && CardRules.findWinner(CardRules.getElements(cards), getValues(cards), lowestWinsSeat >= 0) == bot.seat();
    }

    private int[] getValues(Card[] cards) {
        return new int[] { cards[0].value() + valueBonus[0], cards[1].value() + valueBonus[1] };
    }

    private void judgeRound() {
        DealtCard[] pickedCards = { players[0].takePickedCard(), players[1].takePickedCard() };
        Card[] cards = { pickedCards[0].card(), pickedCards[1].card() };
        String[] elements = CardRules.getElements(cards);
        int[] values = getValues(cards);
        int winner = CardRules.findWinner(elements, values, lowestWinsSeat >= 0);

        if(lowestWinsSeat >= 0) {
            boolean decidedByValue = elements[0].equals(elements[1]) && values[0] != values[1];
            sendPower("power1", lowestWinsSeat, decidedByValue ? winner : -1, LOWEST_WINS, List.of());
        }

        sendPlayedPowers(cards);
        if(winner >= 0) {
            players[winner].scoreCard(pickedCards[winner]);
            applyScoredPower(winner, cards[winner].power());
        }

        Map<String, Object> judgeMove = createMove("judge", winner, List.of());
        judgeMove.put("cards", List.of(pickedCards[0].toData(), pickedCards[1].toData()));
        sendToBoth(judgeMove);
        CardStamps.onCardsShown(world, players, cards);
        startNextRound();

        List<Integer> winningSet = winner < 0 ? null : CardRules.findWinningSet(players[winner].wonCards());
        if(winningSet != null) {
            finish(winner, winningSet);
        }
    }

    private void startNextRound() {
        roundStartedAt = System.nanoTime();
        valueBonus = nextValueBonus;
        blockedElements = nextBlockedElements;
        lowestWinsSeat = nextLowestWinsSeat;
        nextValueBonus = new int[2];
        nextBlockedElements = new String[2];
        nextLowestWinsSeat = -1;
    }

    private void sendPlayedPowers(Card[] cards) {
        for(int seat = 0; seat < cards.length; seat++) {
            int power = cards[seat].power();
            if(power == LOWEST_WINS) {
                nextLowestWinsSeat = seat;
            }

            if(power == LOWEST_WINS || CardRules.swapsElements(power)) {
                sendPower("power", seat, 1 - seat, power, List.of());
            }
        }
    }

    private void applyScoredPower(int winner, int power) {
        int loser = 1 - winner;
        if(power == RAISE_OWN_VALUE) {
            nextValueBonus[winner] += 2;
            sendPower("power", winner, winner, power, List.of());
            return;
        }

        if(power == LOWER_OTHER_VALUE) {
            nextValueBonus[loser] -= 2;
            sendPower("power", winner, loser, power, List.of());
            return;
        }

        if(BLOCKED_ELEMENTS.containsKey(power)) {
            nextBlockedElements[loser] = BLOCKED_ELEMENTS.get(power);
            sendPower("power", winner, loser, power, List.of());
            return;
        }

        List<Integer> removedCards = CardRules.discard(players[loser].wonCards(), power);
        if(removedCards != null) {
            sendPower("power", winner, loser, power, removedCards);
        }
    }

    private void finish(int winner, List<Integer> winningCards) {
        over = true;
        sendToBoth(Map.of("type", "over", "winseat", winner, "ids", winningCards));
        CardJitsuProgress.onGameOver(world, players, winner);
        CardStamps.onWin(world, players[winner], players[1 - winner], winningCards);
    }

    private void send(CardPlayer player, Map<String, Object> message) {
        CardJitsuManager.send(world, player, message);
    }

    private void sendToBoth(Map<String, Object> message) {
        send(players[0], message);
        send(players[1], message);
    }

    private static Map<String, Object> createMove(String instruction, int seat, List<?> data) {
        Map<String, Object> move = new HashMap<>();
        move.put("type", "move");
        move.put("instr", instruction);
        move.put("seat", seat);
        move.put("data", data);

        return move;
    }

    private void sendPower(String instruction, int owner, int receiver, int power, List<Integer> removedCards) {
        sendToBoth(Map.of("type", "move", "instr", instruction, "owner", owner, "receiver", receiver, "pow", power, "rems", removedCards));
    }
}
