package org.awesome.game.cardjitsu.fire;

import org.awesome.game.cardjitsu.AnimationWatch;
import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.DealtCard;
import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

public class FireGame {
    private static final int TABLET_COUNT = 6;
    private static final int STEP_MILLIS = 22000;
    private static final int FIRE_SUIT_RANK = 4;
    private static final int SPIN_TIME = 2000;
    private static final int RESULT_TIME = 2000;
    private static final int TURN_TIME = SPIN_TIME + RESULT_TIME;

    private enum Step { LOADING, CHOOSE_SPACE, CHOOSE_ELEMENT, CHOOSE_OPPONENT, BATTLE, SYNC, OVER }

    private final GameWorld world;
    private final List<FirePlayer> players;
    private Step step = Step.LOADING;
    private FirePlayer activePlayer;
    private FireBattle battle;
    private List<FirePlayer> opponents = List.of();
    private int spinAmount;
    private int tablet;
    private int placesLeft;
    private int stepId;
    private long turnStartedAt;

    public FireGame(GameWorld world, List<FirePlayer> players) {
        this.world = world;
        this.players = players;
        this.placesLeft = players.size();
        this.activePlayer = players.get(players.size() - 1);
    }

    public List<FirePlayer> players() {
        return players;
    }

    public FirePlayer getPlayer(String username) {
        return players.stream().filter(player -> player.username().equals(username)).findFirst().orElse(null);
    }

    private List<FirePlayer> getPlayingPlayers() {
        return players.stream().filter(FirePlayer::isPlaying).toList();
    }

    public void ready(FirePlayer player) {
        player.setSynced(true);
        if(step == Step.LOADING || step == Step.SYNC) {
            tryNextTurn();
        }
    }

    private void tryNextTurn() {
        if(!getPlayingPlayers().stream().allMatch(player -> player.isBot() || player.isSynced())) {
            return;
        }

        long timeLeft = TURN_TIME - AnimationWatch.getMillisSince(turnStartedAt);
        if(step == Step.SYNC && timeLeft > 0) {
            FireManager.startTimer(this, stepId, timeLeft);
            return;
        }

        startTurn();
    }

    private void startTurn() {
        if(step == Step.LOADING) {
            sendToPlaying(Map.of("type", "start", "players", players.stream().map(FirePlayer::toMap).toList()));
        }

        activePlayer = getNextPlayer();
        spinAmount = ThreadLocalRandom.current().nextInt(TABLET_COUNT) + 1;
        tablet = 0;
        turnStartedAt = System.nanoTime();
        startStep(Step.CHOOSE_SPACE);

        for(FirePlayer player : getPlayingPlayers()) {
            player.setSynced(false);
            player.fillHand();
            send(player, Map.of(
                "type", "turn",
                "seat", activePlayer.seat(),
                "spin", spinAmount,
                "targets", getTargets(),
                "hand", player.getHandData()
            ));
        }

        if(activePlayer.isBot()) {
            playForActivePlayer();
        }
    }

    private void startStep(Step nextStep) {
        step = nextStep;
        stepId++;
        FireManager.startTimer(this, stepId, STEP_MILLIS);
    }

    private FirePlayer getNextPlayer() {
        FirePlayer player = activePlayer;
        do {
            player = players.get((player.seat() + 1) % players.size());
        } while(!player.isPlaying());

        return player;
    }

    private List<Integer> getTargets() {
        return List.of(FireBoard.move(activePlayer.space(), spinAmount), FireBoard.move(activePlayer.space(), -spinAmount));
    }

    public void chooseTablet(FirePlayer player, int chosenTablet) {
        boolean validTablet = chosenTablet >= 1 && chosenTablet <= TABLET_COUNT;
        if(step == Step.CHOOSE_SPACE && player == activePlayer && tablet == 0 && validTablet) {
            tablet = chosenTablet;
            sendToPlaying(Map.of("type", "tablet", "seat", player.seat(), "tablet", tablet));
        }
    }

    public void chooseSpace(FirePlayer player, int space) {
        if(step == Step.CHOOSE_SPACE && player == activePlayer && getTargets().contains(space)) {
            moveActivePlayer(space);
        }
    }

    public void chooseElement(FirePlayer player, String element) {
        if(step == Step.CHOOSE_ELEMENT && player == activePlayer && FireBoard.ELEMENTS.contains(element)) {
            startBattle(FireBattle.createTrump(getPlayingPlayers(), element));
        }
    }

    public void chooseOpponent(FirePlayer player, int seat) {
        if(step != Step.CHOOSE_OPPONENT || player != activePlayer) {
            return;
        }

        opponents.stream().filter(opponent -> opponent.seat() == seat).findFirst()
            .ifPresent(opponent -> startBattle(FireBattle.createCardJitsu(activePlayer, opponent)));
    }

    private void moveActivePlayer(int space) {
        activePlayer.setSpace(space);
        sendToPlaying(Map.of(
            "type", "move",
            "seat", activePlayer.seat(),
            "spaces", players.stream().map(FirePlayer::space).toList(),
            "tablet", Math.max(tablet, 1)
        ));

        List<FirePlayer> otherPlayers = getPlayingPlayers().stream().filter(player -> player != activePlayer).toList();
        List<FirePlayer> playersOnSpace = otherPlayers.stream().filter(player -> player.space() == space).toList();
        String spaceType = FireBoard.getSpace(space);
        if(!playersOnSpace.isEmpty()) {
            askForOpponent(playersOnSpace);
            return;
        }

        switch(spaceType) {
            case FireBoard.CHOOSE_OPPONENT -> askForOpponent(otherPlayers);
            case FireBoard.CHOOSE_ELEMENT -> askForElement();
            default -> startBattle(FireBattle.createTrump(getPlayingPlayers(), spaceType));
        }
    }

    private void askForOpponent(List<FirePlayer> possibleOpponents) {
        if(possibleOpponents.size() == 1) {
            startBattle(FireBattle.createCardJitsu(activePlayer, possibleOpponents.get(0)));
            return;
        }

        opponents = possibleOpponents;
        step = Step.CHOOSE_OPPONENT;
        sendToPlaying(Map.of("type", "opponents", "seats", opponents.stream().map(FirePlayer::seat).toList()));
    }

    private void askForElement() {
        step = Step.CHOOSE_ELEMENT;
        sendToPlaying(Map.of("type", "elements"));
    }

    private void startBattle(FireBattle newBattle) {
        battle = newBattle;
        startStep(Step.BATTLE);
        sendToPlaying(Map.of(
            "type", "battle",
            "battle", battle.type(),
            "seats", battle.getSeats(),
            "element", battle.trump() == null ? "" : battle.trump()
        ));

        battle.players().stream().filter(FirePlayer::hasLeft).forEach(this::pickRandomCard);
    }

    public void chooseCard(FirePlayer player, int slot) {
        if(step == Step.BATTLE && battle.isWaitingFor(player) && player.canPlay(slot, battle.trump())) {
            pickCard(player, slot);
        }
    }

    private void pickCard(FirePlayer player, int slot) {
        player.pickCard(slot);
        sendToPlaying(Map.of("type", "picked", "seat", player.seat()));

        battle.players().stream()
            .filter(opponent -> opponent.isBot() && battle.isWaitingFor(opponent))
            .forEach(sensei -> pickSenseiCard(sensei, player));
        if(step == Step.BATTLE && battle.isEveryCardPicked()) {
            resolveBattle();
        }
    }

    private void pickRandomCard(FirePlayer player) {
        if(step == Step.BATTLE && battle.isWaitingFor(player)) {
            pickCard(player, player.getRandomSlot(battle.trump()));
        }
    }

    private void pickSenseiCard(FirePlayer sensei, FirePlayer player) {
        List<Card> cards = CardData.getAllCards();
        List<Card> winningCards = cards.stream().filter(card -> battle.beats(card, player.pickedCard().card())).toList();
        List<Card> choices = player.rank() >= FIRE_SUIT_RANK || winningCards.isEmpty() ? cards : winningCards;

        sensei.hand().put(0, new DealtCard(0, choices.get(ThreadLocalRandom.current().nextInt(choices.size()))));
        pickCard(sensei, 0);
    }

    private void resolveBattle() {
        battle.resolve();
        List<FirePlayer> watchers = getPlayingPlayers();
        List<FirePlayer> finishedPlayers = givePlaces();
        Map<String, Object> result = Map.of(
            "type", "result",
            "battle", battle.type(),
            "element", battle.winningElement(),
            "seats", battle.getSeats(),
            "cards", battle.players().stream().map(player -> player.takePickedCard().toData()).toList(),
            "energies", battle.players().stream().map(FirePlayer::energy).toList(),
            "results", battle.results(),
            "places", getPlaces()
        );
        watchers.forEach(player -> showResult(player, result));
        battle.players().forEach(player -> FireProgress.onBattle(world, player));
        finishedPlayers.forEach(this::finish);

        if(getPlayingPlayers().isEmpty()) {
            end();
            return;
        }

        startStep(Step.SYNC);
    }

    private void showResult(FirePlayer player, Map<String, Object> result) {
        player.animations().start(battle.players().contains(player) ? RESULT_TIME : 0);
        send(player, result);
    }

    public String findProblem(FirePlayer player, String choice) {
        long turnTime = AnimationWatch.getMillisSince(turnStartedAt);
        if(choice.equals("space") && step == Step.CHOOSE_SPACE && player == activePlayer && turnTime < SPIN_TIME / 2) {
            return "moved " + turnTime + " ms after the turn started";
        }

        return null;
    }

    private List<FirePlayer> givePlaces() {
        List<FirePlayer> playingPlayers = getPlayingPlayers();
        for(FirePlayer player : playingPlayers) {
            if(player.energy() <= 0) {
                player.setPlace(placesLeft--);
            }
        }

        if(placesLeft == 1) {
            getPlayingPlayers().forEach(winner -> winner.setPlace(1));
        }

        return playingPlayers.stream().filter(player -> !player.isPlaying()).toList();
    }

    private List<Integer> getPlaces() {
        return players.stream().map(FirePlayer::place).toList();
    }

    private void finish(FirePlayer player) {
        if(!player.isBot()) {
            boolean againstSensei = players.stream().anyMatch(FirePlayer::isBot);
            FireProgress.onFinished(world, player, players.size(), againstSensei);
        }

        send(player, Map.of("type", "over", "places", getPlaces()));
    }

    private void end() {
        step = Step.OVER;
        stepId++;
    }

    public void timeOut(int timedOutStep) {
        if(timedOutStep != stepId) {
            return;
        }

        if(step == Step.BATTLE) {
            battle.players().forEach(this::pickRandomCard);
            return;
        }

        if(step == Step.SYNC) {
            startTurn();
            return;
        }

        send(activePlayer, Map.of("type", "timeout"));
        playForActivePlayer();
    }

    private void playForActivePlayer() {
        if(step == Step.CHOOSE_SPACE) {
            moveActivePlayer(pickRandom(getTargets()));
        }

        if(step == Step.CHOOSE_ELEMENT) {
            chooseElement(activePlayer, pickRandom(FireBoard.ELEMENTS));
        }

        if(step == Step.CHOOSE_OPPONENT) {
            chooseOpponent(activePlayer, pickRandom(opponents).seat());
        }
    }

    private static <T> T pickRandom(List<T> choices) {
        return choices.get(ThreadLocalRandom.current().nextInt(choices.size()));
    }

    public void leave(FirePlayer player) {
        player.setLeft();
        if(!player.isPlaying()) {
            return;
        }

        player.setPlace(placesLeft--);
        sendToPlaying(Map.of("type", "left", "seat", player.seat()));
        if(getPlayingPlayers().size() < 2) {
            end();
            sendToPlaying(Map.of("type", "close"));
            return;
        }

        continueWithout(player);
    }

    private void continueWithout(FirePlayer player) {
        if(step == Step.LOADING || step == Step.SYNC) {
            tryNextTurn();
            return;
        }

        if(step == Step.BATTLE) {
            pickRandomCard(player);
            return;
        }

        if(player == activePlayer) {
            playForActivePlayer();
        }
    }

    private void send(FirePlayer player, Map<String, Object> message) {
        FireManager.send(world, player, message);
    }

    private void sendToPlaying(Map<String, Object> message) {
        getPlayingPlayers().forEach(player -> send(player, message));
    }
}
