package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

// same rules as cartsurferGame.js and cartsurferMoves.js
public class CartRun extends GameReplay {
    private static final JsonNode data = JsonUtil.readGameData("replays/cartsurfer.json");
    private static final int STEPS_PER_SECOND = 24;
    private static final int SPACE = 32;
    private static final int CORNER_POINTS = 10;
    private static final int CORNER_LOOP_FRAME = 4;
    private static final List<Integer> KEY_ORDER = List.of(37, 39, 38, 40, SPACE);
    private static final List<String> KEYS = List.of("left", "right", "up", "down", "space");
    private static final Set<String> MOVES_ENDING_STANCE = Set.of("grind", "spin", "lean");
    private static final Map<String, Integer> MAX_MOVE_FRAMES = Map.of("grind", 28, "slide", 32);
    private static final Map<String, Integer> TRICK_SCORES = Map.of(
        "olie", 20, "backflip", 100, "slam", 30, "spin", 80, "handstand", 80,
        "flap", 50, "running", 80, "grind", 80, "slide", 40, "lean", 10
    );

    private static final Map<Integer, Integer> SCORE_STAMPS = Map.of(1500, 206, 2500, 208, 3500, 210);
    private static final Map<String, Integer> WOBBLE_FRAMES = Map.of("grind", 18, "slide", 22, "lean", 28);
    private static final Set<String> TRICKS_IN_CART = Set.of("backflip", "spin", "flap", "slam", "grind");

    private enum Kind { MOVE, TRICK, STANCE, NO_STANCE }

    private record Action(Kind kind, String name, String cart) {
    }

    private static final Map<String, Map<String, Action>> KEY_ACTIONS = Map.of(
        "surfing", Map.of(
            "left", new Action(Kind.MOVE, "slide", "slideLeft"),
            "right", new Action(Kind.MOVE, "slide", "slideRight"),
            "space", new Action(Kind.TRICK, "olie", "olie"),
            "up", new Action(Kind.TRICK, "handstand", "handstand"),
            "down", new Action(Kind.NO_STANCE, null, null)
        ),
        "wheelie", Map.of(
            "left", new Action(Kind.MOVE, "grind", "grindLeft"),
            "right", new Action(Kind.MOVE, "grind", "grindRight"),
            "down", new Action(Kind.TRICK, "running", "running"),
            "space", new Action(Kind.TRICK, "backflip", "backflip"),
            "up", new Action(Kind.NO_STANCE, null, null)
        ),
        "jumping", Map.of(
            "left", new Action(Kind.TRICK, "spin", "spinLeft"),
            "right", new Action(Kind.TRICK, "spin", "spinRight"),
            "up", new Action(Kind.TRICK, "flap", "flap"),
            "down", new Action(Kind.TRICK, "slam", "slam")
        ),
        "none", Map.of(
            "left", new Action(Kind.MOVE, "lean", "leanLeft"),
            "right", new Action(Kind.MOVE, "lean", "leanRight"),
            "up", new Action(Kind.STANCE, "surfing", "startSurfing"),
            "down", new Action(Kind.STANCE, "wheelie", "startWheelie"),
            "space", new Action(Kind.STANCE, "jumping", "jumping")
        )
    );

    private final boolean puffle;
    private final Set<Integer> heldKeys = new HashSet<>();
    private final Set<String> tricksDone = new HashSet<>();
    private int tricksInCart;
    private int tricksOutside;
    private int tricksWithPuffle;
    private int flipsInRow;
    private int grindCorners;
    private int surfCorners;
    private boolean wobbling;
    private JsonNode segments = data.path("mines").path(0);
    private int currentSegment;
    private int lastSafeSegment;
    private String track = "straight";
    private int trackFrame = 1;
    private boolean trackStopped;
    private String cart = "riding";
    private int cartFrame = 1;
    private boolean cartStopped;
    private int messageFrame = 1;
    private boolean messagePlaying;
    private int lives = 4;
    private int score;
    private boolean started;
    private boolean listening;
    private boolean riding;
    private boolean over;

    private boolean corner;
    private boolean crashed;
    private boolean moving;
    private String trick;
    private String trickKey;
    private String lastTrick;
    private String move;
    private String stance = "none";
    private String keyDown;
    private int moveFrames;
    private int bonusPoints;

    public CartRun(boolean puffle) {
        super(STEPS_PER_SECOND);
        this.puffle = puffle;
    }

    @Override
    protected int findScore() {
        return score / 10;
    }

    @Override
    protected void event(String name, JsonNode details) {
        int value = details.path(1).asInt();
        if(name.equals("start") && !started && data.path("mines").has(value)) {
            segments = data.path("mines").path(value);
            started = true;
            startRide();
        }

        if(name.equals("down")) {
            pressKey(value);
        }

        if(name.equals("up")) {
            releaseKey(value);
        }
    }

    private void startRide() {
        corner = false;
        crashed = false;
        lastTrick = null;
        keyDown = null;
        bonusPoints = 0;
        wobbling = false;
        currentSegment = lastSafeSegment;
        listening = true;
        riding = true;
        resetStance();
        showSegment();
        setCart("enter");
    }

    private void showSegment() {
        String segment = segments.path(currentSegment).asText();
        if(!segment.equals(track)) {
            track = segment;
            trackFrame = 1;
        }
    }

    private void setCart(String state) {
        if(state.equals(cart)) {
            return;
        }

        cart = state;
        cartFrame = 1;
        cartStopped = false;
    }

    private void resetStance() {
        trick = null;
        endMove();
        stance = "none";
        setCart("riding");
    }

    private void endMove() {
        moving = false;
        move = null;
        moveFrames = 0;
    }

    private String getStanceCart() {
        return stance.equals("none") ? "riding" : stance;
    }

    private void pressKey(int code) {
        boolean isRestartReady = messageFrame >= 50 && messageFrame < 65;
        heldKeys.add(code);
        if(code == SPACE && isRestartReady) {
            messageFrame = 65;
            messagePlaying = true;
            startRide();

            return;
        }

        if(listening && trick == null && !crashed) {
            playAction();
        }
    }

    private void releaseKey(int code) {
        heldKeys.remove(code);
        if(listening && !crashed) {
            stopMove();
            keyDown = null;
        }
    }

    private void playAction() {
        keyDown = KEY_ORDER.stream().filter(heldKeys::contains).findFirst().map(code -> KEYS.get(KEY_ORDER.indexOf(code))).orElse(keyDown);
        Action action = keyDown == null ? null : KEY_ACTIONS.get(stance).get(keyDown);
        if(action == null) {
            return;
        }

        switch(action.kind()) {
            case MOVE -> {
                moving = true;
                move = action.name();
            }
            case TRICK -> {
                trick = action.name();
                trickKey = keyDown;
            }
            case STANCE -> stance = action.name();
            case NO_STANCE -> resetStance();
        }

        if(action.cart() != null) {
            setCart(action.cart());
        }
    }

    private void stopMove() {
        String lastMove = move;
        Integer maxFrames = lastMove == null ? null : MAX_MOVE_FRAMES.get(lastMove);
        if(moving && maxFrames != null && (moveFrames > 10 || bonusPoints > 0)) {
            score += (int) Math.round((double) moveFrames / maxFrames * TRICK_SCORES.get(lastMove)) + bonusPoints;
            bonusPoints = 0;
        }

        if(moving) {
            countMove(lastMove);
            recoverFromWobble();
            endMove();
            setCart(getStanceCart());
        }

        wobbling = false;

        if(lastMove != null && MOVES_ENDING_STANCE.contains(lastMove)) {
            resetStance();
        }
    }

    private void finishTrick() {
        if(trick == null || crashed) {
            return;
        }

        int points = TRICK_SCORES.get(trick);
        score += trick.equals(lastTrick) ? points / 2 : points;
        stance = trick.equals("olie") || trick.equals("handstand") ? "surfing" : "none";
        lastTrick = trick;
        countTrick(trick);
        recoverFromWobble();
        wobbling = false;
        trick = null;
        setCart(getStanceCart());
    }

    private void countTrick(String name) {
        flipsInRow = name.equals("backflip") ? flipsInRow + 1 : 0;
        addStamp(flipsInRow >= 20 ? 224 : null);
        countDifferentTrick(name.equals("spin") ? trickKey + name : name);
        countPlace(name);
    }

    private void countMove(String name) {
        if("left".equals(keyDown) || "right".equals(keyDown)) {
            countDifferentTrick(keyDown + name);
        }

        if(name.equals("lean")) {
            return;
        }

        flipsInRow = 0;
        countPlace(name);
    }

    private void countDifferentTrick(String name) {
        tricksDone.add(name);
        addStamp(tricksDone.size() >= 14 ? 218 : null);
    }

    private void countPlace(String name) {
        boolean isInCart = TRICKS_IN_CART.contains(name);
        tricksInCart += isInCart ? 1 : 0;
        tricksOutside += isInCart ? 0 : 1;
        tricksWithPuffle += puffle ? 1 : 0;
        addStamp(tricksInCart >= 10 ? 214 : null);
        addStamp(tricksOutside >= 10 ? 216 : null);
        addStamp(tricksWithPuffle >= 20 ? 226 : null);
    }

    private void countCorner() {
        grindCorners += "grind".equals(move) ? 1 : 0;
        surfCorners += stance.equals("surfing") ? 1 : 0;
        addStamp(grindCorners == 8 ? 220 : null);
        addStamp(surfCorners == 8 ? 222 : null);
    }

    private void recoverFromWobble() {
        if(wobbling) {
            addStamp(212);
            addStamp(puffle ? 228 : null);
        }
    }

    @Override
    protected void step(JsonNode input) {
        if(over) {
            return;
        }

        playTrack();
        if(over) {
            return;
        }

        playCart();
        if(riding) {
            updateRide();
            SCORE_STAMPS.forEach((needed, stamp) -> addStamp(score >= needed ? stamp : null));
        }

        playMessages();
    }

    private void playTrack() {
        if(trackStopped) {
            return;
        }

        JsonNode clip = data.path("tracks").path(track);
        trackFrame = trackFrame % clip.path("frames").asInt() + 1;
        switch(clip.path("events").path(String.valueOf(trackFrame)).asText()) {
            case "nextSeg" -> enterNextSegment();
            case "startCorner" -> corner = started;
            case "stopCorner" -> stopCorner();
            case "finish" -> {
                finishGame();
                trackStopped = true;
            }
            default -> { }
        }
    }

    private void enterNextSegment() {
        if(segments.path(currentSegment).asText().equals("straight")) {
            lastSafeSegment = currentSegment;
        }

        currentSegment = !started || crashed || over ? lastSafeSegment : currentSegment + 1;
        showSegment();
    }

    private void stopCorner() {
        corner = false;
        if(!started || crashed) {
            return;
        }

        countCorner();
        if("grind".equals(move) || "slide".equals(move)) {
            bonusPoints = CORNER_POINTS;
            return;
        }

        score += CORNER_POINTS;
    }

    private void playCart() {
        if(cartStopped) {
            return;
        }

        JsonNode clip = data.path("carts").path(cart);
        cartFrame = cartFrame % clip.path("length").asInt() + 1;
        int eventFrame = (cartFrame - 1) % clip.path("frames").asInt() + 1;
        switch(clip.path("events").path(String.valueOf(eventFrame)).asText()) {
            case "stop" -> cartStopped = true;
            case "stopTrick" -> finishTrick();
            case "noStance" -> resetStance();
            case "cornerLoop" -> cartFrame = corner ? CORNER_LOOP_FRAME : cartFrame;
            default -> { }
        }
    }

    private void updateRide() {
        if(crashed) {
            return;
        }

        String crash = checkMoveTime();
        if(crash != null) {
            crash(crash);
            return;
        }

        wobbling |= moving && moveFrames >= WOBBLE_FRAMES.get(move);

        String cornerKey = segments.path(currentSegment).asText().equals("rightCorner") ? "right" : "left";
        if(corner && (trick != null || !cornerKey.equals(keyDown))) {
            flipsInRow = 0;
            crash("midCrash");
        }
    }

    private String checkMoveTime() {
        if(!moving || corner) {
            return null;
        }

        moveFrames++;
        if(moveFrames > 38 || moveFrames > 32 && move.equals("slide")) {
            return "left".equals(keyDown) ? "leftCrash" : "rightCrash";
        }

        return move.equals("grind") && moveFrames > 28 && moveFrames <= 32 ? "midCrash" : null;
    }

    private void crash(String state) {
        crashed = true;
        lives--;
        setCart(state);
        if(lives == 0) {
            finishGame();
            return;
        }

        listening = false;
        riding = false;
        messageFrame = 20;
        messagePlaying = true;
    }

    private void finishGame() {
        over = true;
        listening = false;
        riding = false;
    }

    private void playMessages() {
        if(!messagePlaying) {
            return;
        }

        messageFrame++;
        if(messageFrame == 60) {
            messagePlaying = false;
        }

        if(messageFrame >= 71) {
            messageFrame = 1;
            messagePlaying = false;
        }
    }
}
