package org.awesome.game.cardjitsu;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class CardGame {
    public interface Sender {
        void send(CardPlayer player, Map<String, Object> message);
    }

    private static final int HAND_SIZE = 5;
    private static final Map<String, String> BEATS = Map.of("f", "s", "s", "w", "w", "f");
    private static final Map<Integer, String[]> SWAPS = Map.of(16, new String[] { "w", "f" }, 17, new String[] { "s", "w" }, 18, new String[] { "f", "s" });
    private static final Map<Integer, String> BLOCKS = Map.of(13, "s", 14, "f", 15, "w");
    private static final Map<Integer, String> DISCARD_ELEMENT = Map.of(4, "s", 5, "w", 6, "f");
    private static final String[] COLORS = { "r", "b", "g", "y", "o", "p" };
    private static final int BLACK_BELT = 9;

    private final CardPlayer[] players;
    private final String schema;
    private final Sender sender;
    private final int[] valueBonus = new int[2];
    private final int[] nextBonus = new int[2];
    private final String[] blocked = new String[2];
    private final String[] nextBlocked = new String[2];
    private int reverseOwner = -1;
    private int nextReverseOwner = -1;
    private int nextCardId = 1;
    private boolean started;
    private boolean over;

    public CardGame(CardPlayer[] players, String schema, Sender sender) {
        this.players = players;
        this.schema = schema;
        this.sender = sender;
    }

    public CardPlayer[] players() {
        return players;
    }

    public CardPlayer getPlayer(String username) {
        for(CardPlayer player : players) {
            if(player.username().equals(username)) {
                return player;
            }
        }

        return null;
    }

    public boolean isOver() {
        return over;
    }

    public void ready(CardPlayer player) {
        player.setReady();

        List<Map<String, Object>> list = new ArrayList<>();
        for(CardPlayer other : players) {
            Map<String, Object> info = new HashMap<>();
            info.put("seat", other.seat());
            info.put("name", other.displayName());
            info.put("color", other.color());
            info.put("rank", other.rank());
            list.add(info);
        }

        sender.send(player, Map.of("type", "join", "seat", player.seat(), "players", list));
        if(started || !players[0].isReady() || !players[1].isReady()) {
            return;
        }

        started = true;
        broadcast(Map.of("type", "start"));
    }

    public void deal(CardPlayer player, int count) {
        if(!started || over) {
            return;
        }

        List<DealtCard> dealt = new ArrayList<>();
        while(dealt.size() < count && player.hand().size() < HAND_SIZE) {
            Card card = player.draw();
            if(card == null) {
                break;
            }

            DealtCard entry = new DealtCard(nextCardId++, card);
            player.hand().put(entry.id(), entry);
            dealt.add(entry);
        }

        sender.send(player, move("deal", player.seat(), dealt.stream().map(DealtCard::toData).toList()));
        sender.send(opponentOf(player), move("deal", player.seat(), dealt.stream().map(DealtCard::hiddenData).toList()));
        if(!player.isBot() && opponentOf(player).isBot()) {
            deal(opponentOf(player), count);
        }
    }

    public void pick(CardPlayer player, int id) {
        if(!started || over || player.pick() != null) {
            return;
        }

        DealtCard card = player.hand().get(id);
        if(card == null || card.card().element().equals(blocked[player.seat()])) {
            return;
        }

        player.pickCard(id);
        broadcast(move("pick", player.seat(), List.of(id)));

        CardPlayer opponent = opponentOf(player);
        if(opponent.isBot() && opponent.pick() == null) {
            botPick(opponent, player);
        }

        if(players[0].pick() != null && players[1].pick() != null) {
            judge();
        }
    }

    public void suddenDeath(CardPlayer player) {
        if(!started || over) {
            return;
        }

        finish(opponentOf(player).seat(), List.of());
    }

    public void leave(CardPlayer player) {
        player.setLeft();
        if(over) {
            return;
        }

        over = true;
        CardPlayer opponent = opponentOf(player);
        if(!opponent.hasLeft()) {
            sender.send(opponent, Map.of("type", "close", "name", player.displayName()));
        }
    }

    private void botPick(CardPlayer bot, CardPlayer human) {
        DealtCard choice = human.rank() >= BLACK_BELT ? randomPlayable(bot) : winningCard(bot, human.pick().card());
        if(choice == null) {
            return;
        }

        bot.pickCard(choice.id());
        broadcast(move("pick", bot.seat(), List.of(choice.id())));
    }

    private DealtCard winningCard(CardPlayer bot, Card against) {
        for(DealtCard card : bot.hand().values()) {
            if(canPlay(bot, card.card()) && beats(bot, card.card(), against)) {
                return card;
            }
        }

        List<Card> all = new ArrayList<>(CardData.getAllCards());
        Collections.shuffle(all);
        for(Card card : all) {
            if(card.power() == 0 && canPlay(bot, card) && beats(bot, card, against)) {
                return replaceInHand(bot, card);
            }
        }

        return randomPlayable(bot);
    }

    private DealtCard randomPlayable(CardPlayer bot) {
        List<DealtCard> playable = bot.hand().values().stream().filter(card -> canPlay(bot, card.card())).toList();
        List<DealtCard> choices = playable.isEmpty() ? List.copyOf(bot.hand().values()) : playable;
        if(choices.isEmpty()) {
            return null;
        }

        return choices.get((int) (Math.random() * choices.size()));
    }

    private DealtCard replaceInHand(CardPlayer bot, Card card) {
        if(bot.hand().isEmpty()) {
            return null;
        }

        int id = bot.hand().keySet().iterator().next();
        DealtCard replaced = new DealtCard(id, card);
        bot.hand().put(id, replaced);

        return replaced;
    }

    private boolean canPlay(CardPlayer player, Card card) {
        return !card.element().equals(blocked[player.seat()]);
    }

    private boolean beats(CardPlayer bot, Card card, Card against) {
        Card[] cards = new Card[2];
        cards[bot.seat()] = card;
        cards[1 - bot.seat()] = against;

        return compare(elementsOf(cards), valuesOf(cards), reverseOwner >= 0) == bot.seat();
    }

    private String[] elementsOf(Card[] cards) {
        String[] elements = { cards[0].element(), cards[1].element() };
        applySwaps(cards, elements);

        return elements;
    }

    private int[] valuesOf(Card[] cards) {
        return new int[] { cards[0].value() + valueBonus[0], cards[1].value() + valueBonus[1] };
    }

    private void judge() {
        DealtCard[] picks = { players[0].pick(), players[1].pick() };
        Card[] cards = { picks[0].card(), picks[1].card() };
        String[] elements = elementsOf(cards);
        int[] values = valuesOf(cards);
        int winner = compare(elements, values, reverseOwner >= 0);

        List<Map<String, Object>> powers = new ArrayList<>();
        if(reverseOwner >= 0) {
            boolean decided = elements[0].equals(elements[1]) && values[0] != values[1];
            powers.add(power("power1", reverseOwner, decided ? winner : -1, 1, List.of()));
        }

        valueBonus[0] = 0;
        valueBonus[1] = 0;
        nextBlocked[0] = null;
        nextBlocked[1] = null;
        nextReverseOwner = -1;
        addPlayedPowers(picks, powers);

        DealtCard[] taken = { players[0].takePick(), players[1].takePick() };
        if(winner >= 0) {
            players[winner].wins().add(taken[winner]);
            addScoredPower(winner, taken[winner].card().power(), powers);
        }

        for(Map<String, Object> message : powers) {
            broadcast(message);
        }

        Map<String, Object> judge = move("judge", winner, List.of());
        judge.put("cards", List.of(taken[0].toData(), taken[1].toData()));
        broadcast(judge);

        endRound();
        if(winner < 0) {
            return;
        }

        List<Integer> set = findWinningSet(players[winner].wins());
        if(set != null) {
            finish(winner, set);
        }
    }

    private void endRound() {
        reverseOwner = nextReverseOwner;
        System.arraycopy(nextBonus, 0, valueBonus, 0, 2);
        nextBonus[0] = 0;
        nextBonus[1] = 0;
        blocked[0] = nextBlocked[0];
        blocked[1] = nextBlocked[1];
    }

    private void applySwaps(Card[] cards, String[] elements) {
        for(Card card : cards) {
            String[] swap = SWAPS.get(card.power());
            if(swap == null) {
                continue;
            }

            for(int i = 0; i < elements.length; i++) {
                if(elements[i].equals(swap[0])) {
                    elements[i] = swap[1];
                }
            }
        }
    }

    private static int compare(String[] elements, int[] values, boolean reverse) {
        if(BEATS.get(elements[0]).equals(elements[1])) {
            return 0;
        }

        if(BEATS.get(elements[1]).equals(elements[0])) {
            return 1;
        }

        if(values[0] == values[1]) {
            return -1;
        }

        boolean firstHigher = values[0] > values[1];

        return firstHigher != reverse ? 0 : 1;
    }

    private void addPlayedPowers(DealtCard[] picks, List<Map<String, Object>> powers) {
        for(int seat = 0; seat < 2; seat++) {
            int pow = picks[seat].card().power();
            if(pow == 1) {
                nextReverseOwner = seat;
            }

            if(pow == 1 || SWAPS.containsKey(pow)) {
                powers.add(power("power", seat, 1 - seat, pow, List.of()));
            }
        }
    }

    private void addScoredPower(int winner, int pow, List<Map<String, Object>> powers) {
        int loser = 1 - winner;
        if(pow == 2) {
            nextBonus[winner] += 2;
            powers.add(power("power", winner, winner, pow, List.of()));
            return;
        }

        if(pow == 3) {
            nextBonus[loser] -= 2;
            powers.add(power("power", winner, loser, pow, List.of()));
            return;
        }

        if(BLOCKS.containsKey(pow)) {
            nextBlocked[loser] = BLOCKS.get(pow);
            powers.add(power("power", winner, loser, pow, List.of()));
            return;
        }

        List<Integer> removed = discard(players[loser].wins(), pow);
        if(removed != null) {
            powers.add(power("power", winner, loser, pow, removed));
        }
    }

    private static List<Integer> discard(List<DealtCard> wins, int pow) {
        String element = DISCARD_ELEMENT.get(pow);
        String color = pow >= 7 && pow <= 12 ? COLORS[pow - 7] : null;
        String allColor = pow >= 19 && pow <= 24 ? COLORS[pow - 19] : null;
        if(element == null && color == null && allColor == null) {
            return null;
        }

        List<Integer> removed = new ArrayList<>();
        for(DealtCard card : new ArrayList<>(wins)) {
            boolean match = card.card().element().equals(element) || card.card().color().equals(color) || card.card().color().equals(allColor);
            if(!match || (allColor == null && !removed.isEmpty())) {
                continue;
            }

            wins.remove(card);
            removed.add(card.id());
        }

        return removed;
    }

    static List<Integer> findWinningSet(List<DealtCard> wins) {
        int len = wins.size();
        for(int a = 0; a < len; a++) {
            for(int b = a + 1; b < len; b++) {
                List<Integer> set = completeSet(wins, a, b);
                if(set != null) {
                    return set;
                }
            }
        }

        return null;
    }

    private static List<Integer> completeSet(List<DealtCard> wins, int a, int b) {
        Card first = wins.get(a).card();
        Card second = wins.get(b).card();
        for(int c = b + 1; c < wins.size(); c++) {
            Card third = wins.get(c).card();
            if(isWinningSet(first, second, third)) {
                return List.of(wins.get(a).id(), wins.get(b).id(), wins.get(c).id());
            }
        }

        return null;
    }

    private static boolean isWinningSet(Card first, Card second, Card third) {
        boolean colors = !first.color().equals(second.color()) && !first.color().equals(third.color()) && !second.color().equals(third.color());
        if(!colors) {
            return false;
        }

        boolean same = first.element().equals(second.element()) && second.element().equals(third.element());
        boolean different = !first.element().equals(second.element()) && !first.element().equals(third.element()) && !second.element().equals(third.element());

        return same || different;
    }

    private void finish(int winseat, List<Integer> ids) {
        over = true;
        Map<String, Object> message = new HashMap<>();
        message.put("type", "over");
        message.put("winseat", winseat);
        message.put("ids", ids);
        broadcast(message);
        CardJitsuProgress.onGameOver(schema, players, winseat, sender);
    }

    private CardPlayer opponentOf(CardPlayer player) {
        return players[1 - player.seat()];
    }

    private void broadcast(Map<String, Object> message) {
        for(CardPlayer player : players) {
            if(!player.hasLeft()) {
                sender.send(player, message);
            }
        }
    }

    private static Map<String, Object> move(String instr, int seat, List<?> data) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("type", "move");
        ret.put("instr", instr);
        ret.put("seat", seat);
        ret.put("data", data);

        return ret;
    }

    private Map<String, Object> power(String instr, int owner, int receiver, int pow, List<Integer> removed) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("type", "move");
        ret.put("instr", instr);
        ret.put("owner", owner);
        ret.put("receiver", receiver);
        ret.put("pow", pow);
        ret.put("rems", removed);

        return ret;
    }
}
