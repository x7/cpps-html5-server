package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

// same rules as astrobarrierGame.js, astrobarrierTargets.js and astrobarrierWeapons.js
public class AstroRun extends GameReplay {
    private static final Map<String, JsonNode> levels = new HashMap<>();
    private static final int STEPS_PER_SECOND = 24;
    private static final int LEFT = 1;
    private static final int RIGHT = 2;
    private static final int SPACE = 4;
    private static final int ENTER = 8;
    private static final int SKIP = 16;
    private static final int MEMBER_LEVEL = 5;
    private static final int LAST_LEVEL = 40;
    private static final int MESSAGE_TIME = 57;
    private static final double SHIP_Y = 459.9;
    private static final String EXPERT_LEVEL = "secret2-10";
    private static final int EXPERT_HITS = 5;
    private static final int EXPERT_START = 45;
    private static final int LIVES_FOR_STAMP = 8;
    private static final Map<Integer, Integer> LEVEL_STAMPS = Map.of(5, 51, 40, 53);
    // level: stamp, most shots
    private static final Map<Integer, int[]> PERFECT_STAMPS = Map.of(
        5, new int[] { 52, 15 }, 10, new int[] { 57, 32 }, 20, new int[] { 58, 71 }, 30, new int[] { 60, 112 }
    );

    private enum Screen { PLAYING, INTRO, MESSAGE, END }
    private enum Message { NONE, RESTART, NEXT, MEMBER }

    static {
        for(JsonNode level : AstroTarget.data.path("levels")) {
            levels.put(level.path("id").asText(), level);
        }
    }

    private final boolean member;
    private final double[] shot = new double[2];
    private final double[] turretShot = new double[2];
    private List<AstroTarget> targets = List.of();
    private AstroTarget turret;
    private JsonNode levelData;
    private String levelId;
    private Screen screen = Screen.END;
    private Message message = Message.NONE;
    private int messageTimer;
    private int level;
    private int levelsStarted;
    private int secretSet;
    private int lives;
    private int score;
    private int savedScore;
    private int ammo;
    private int hits;
    private int shipX;
    private int totalShots;
    private int extraLives;
    private boolean restarted;
    private boolean foundSecret;
    private boolean shotFlying;
    private boolean turretShotFlying;
    private boolean shipDestroyed;
    private boolean levelCleared;

    public AstroRun(boolean member) {
        super(STEPS_PER_SECOND);
        this.member = member;
    }

    @Override
    protected int findScore() {
        return score;
    }

    @Override
    protected void event(String name, JsonNode move) {
        if(name.equals("start") && screen == Screen.END) {
            startGame();
        }

        if(name.equals("continue") && screen == Screen.MESSAGE && message == Message.MEMBER && member) {
            advanceLevel();
        }
    }

    private void startGame() {
        level = 1;
        levelsStarted = 1;
        secretSet = 0;
        lives = 2;
        score = 0;
        savedScore = 0;
        totalShots = 0;
        extraLives = 0;
        restarted = false;
        foundSecret = false;
        enterLevel("level1");
    }

    private void enterLevel(String id) {
        levelId = id;
        levelData = levels.get(id);
        ammo = levelData.path("shots").asInt();
        hits = 0;
        levelCleared = false;
        shipDestroyed = false;
        shipX = 200;
        message = Message.NONE;
        screen = levelData.path("intro").asBoolean() ? Screen.INTRO : Screen.PLAYING;

        targets = new ArrayList<>();
        for(JsonNode target : levelData.path("targets")) {
            targets.add(new AstroTarget(target));
        }

        shotFlying = false;
        turretShotFlying = false;
        turret = findTarget("turret");
        if(turret != null) {
            turret.aim(levelData.path("turretDirection").asText());
        }
    }

    private AstroTarget findTarget(String type) {
        return targets.stream().filter(target -> target.is(type)).findFirst().orElse(null);
    }

    @Override
    protected void step(JsonNode input) {
        int keys = input.asInt();
        if(screen == Screen.END) {
            return;
        }

        if(screen == Screen.MESSAGE) {
            updateMessage((keys & ENTER) != 0);
            return;
        }

        boolean isIntro = screen == Screen.INTRO;
        targets.forEach(AstroTarget::animate);
        moveShip(keys);
        fireShot(keys);
        moveShot();
        moveTurretShot();
        if(turret != null && !turret.destroyed) {
            turret.follow(levelData.path("turretMove").asText(), shipX);
        }

        checkShot();
        checkTurretShot();
        if(isIntro) {
            updateIntro((keys & ENTER) != 0);
            return;
        }

        checkProgress();
        if(keys >= SKIP && keys < SKIP * 4 && member) {
            level = keys / SKIP * 10;
            levelsStarted = level;
            enterLevel("level" + level);
        }
    }

    private void updateMessage(boolean pressedEnter) {
        if(message == Message.MEMBER) {
            if(pressedEnter && member) {
                advanceLevel();
            }

            return;
        }

        messageTimer--;
        if(messageTimer > 0 && !pressedEnter) {
            return;
        }

        if(message == Message.RESTART) {
            score = savedScore;
            lives--;
            restarted = true;
            enterLevel(levelId);
            return;
        }

        advanceLevel();
    }

    private void updateIntro(boolean pressedEnter) {
        if(screen != Screen.INTRO) {
            return;
        }

        if(ammo <= 0 && !shotFlying) {
            ammo = levelData.path("shots").asInt();
        }

        if(pressedEnter) {
            enterLevel("level" + level);
        }
    }

    private void advanceLevel() {
        level++;
        levelsStarted++;
        savedScore = score;
        if(secretSet == 0 && level > LAST_LEVEL) {
            winGame();
            return;
        }

        enterLevel(getNextLevel());
    }

    private String getNextLevel() {
        if(secretSet == 0) {
            return levels.containsKey("intro" + level) ? "intro" + level : "level" + level;
        }

        if(level <= 10) {
            return "secret" + secretSet + "-" + level;
        }

        boolean wasFirstSet = secretSet == 1;
        secretSet = 0;
        level = wasFirstSet ? 16 : 31;
        addStamp(wasFirstSet ? 56 : null);

        return wasFirstSet ? "intro16" : "level31";
    }

    private void winGame() {
        score += lives * 50;
        screen = Screen.END;
    }

    private void moveShip(int keys) {
        if(shipDestroyed) {
            return;
        }

        if((keys & LEFT) != 0 && shipX > 48) {
            shipX -= 5;
        }

        if((keys & RIGHT) != 0 && shipX < 352) {
            shipX += 5;
        }
    }

    private void fireShot(int keys) {
        if((keys & SPACE) == 0 || shotFlying || levelCleared) {
            return;
        }

        ammo--;
        totalShots += screen == Screen.PLAYING ? 1 : 0;
        shotFlying = true;
        if(turret != null && !turret.destroyed && !turretShotFlying) {
            turretShotFlying = true;
            turretShot[0] = turret.x;
            turretShot[1] = turret.y;
        }
    }

    private void moveShot() {
        if(!shotFlying) {
            shot[0] = shipX;
            shot[1] = SHIP_Y;
            return;
        }

        shot[1] = Math.max(shot[1] - 24, 60);
        shotFlying = shot[1] > 60;
    }

    private void moveTurretShot() {
        if(turret == null) {
            return;
        }

        if(!turretShotFlying) {
            turretShot[0] = turret.x;
            turretShot[1] = turret.y;
        }

        if(turretShotFlying && !turret.destroyed) {
            turret.moveShot(turretShot);
        }

        if(turretShot[0] < -40 || turretShot[0] > 400 || turretShot[1] < 0 || turretShot[1] > 480) {
            turretShotFlying = false;
        }
    }

    private void checkShot() {
        if(!shotFlying) {
            return;
        }

        SpriteBounds bullet = AstroTarget.getBounds("bullet", 2, shot[0], shot[1], 0);
        boolean isBlocked = hitTargets(bullet, false);
        if(hitSecret(bullet, 1)) {
            foundSecret = true;
            return;
        }

        shotFlying = !isBlocked;
    }

    private void checkTurretShot() {
        if(!turretShotFlying) {
            return;
        }

        SpriteBounds bullet = AstroTarget.getBounds("turretBullet", 1, turretShot[0], turretShot[1], turret.getShotAngle());
        boolean isBlocked = hitTargets(bullet, true);
        if(hitSecret(bullet, 2)) {
            addStamp(54);
            return;
        }

        boolean isShipHit = !shipDestroyed && bullet.overlaps(AstroTarget.getBounds("ship", 1, shipX, SHIP_Y, 0));
        turretShotFlying = !isBlocked && !isShipHit;
        if(!isShipHit) {
            return;
        }

        shipDestroyed = lives > 0;
        restartOrLose();
    }

    private void restartOrLose() {
        if(lives <= 0) {
            screen = Screen.END;
            return;
        }

        screen = Screen.MESSAGE;
        message = Message.RESTART;
        messageTimer = MESSAGE_TIME;
    }

    private boolean hitSecret(SpriteBounds bullet, int set) {
        AstroTarget secret = findTarget("secret");
        if(secret == null || !secret.visible || !bullet.overlaps(secret.getBounds())) {
            return false;
        }

        savedScore = score;
        level = 1;
        secretSet = set;
        enterLevel("secret" + set + "-1");

        return true;
    }

    private boolean hitTargets(SpriteBounds bullet, boolean byTurret) {
        List<AstroTarget> hitList = targets.stream().filter(target -> target.canBeHit(byTurret) && bullet.overlaps(target.getBounds())).toList();
        hitList.forEach(target -> hitTarget(target, byTurret));

        return !hitList.isEmpty();
    }

    private void hitTarget(AstroTarget target, boolean byTurret) {
        switch(target.type) {
            case "target" -> scoreHit(target, 2, 10);
            case "slide" -> scoreHit(target, 2, 25);
            case "bonus" -> scoreHit(target, 2, 500);
            case "yellow" -> hitYellow(target);
            case "extraLife" -> hitExtraLife(target, byTurret);
            case "orangeSwitch" -> hitSwitch(target, byTurret);
            case "turret" -> {
                target.destroyed = true;
                target.frame = 5;
                score += 5;
            }
            default -> { }
        }
    }

    private void scoreHit(AstroTarget target, int frame, int points) {
        if(target.hit) {
            return;
        }

        target.frame = frame;
        target.hit = true;
        target.stopped = true;
        hits++;
        score += points;
    }

    private void hitYellow(AstroTarget target) {
        if(target.frame > 1) {
            scoreHit(target, 3, 10);
            return;
        }

        target.frame = 2;
        hits++;
        score += 25;
    }

    private void hitExtraLife(AstroTarget target, boolean byTurret) {
        if(target.hit || hits > 0) {
            scoreHit(target, 2, 25);
            return;
        }

        lives++;
        extraLives++;
        addStamp(byTurret ? 55 : null);
        addStamp(extraLives == LIVES_FOR_STAMP ? 61 : null);
        scoreHit(target, 3, 100);
    }

    private void hitSwitch(AstroTarget target, boolean byTurret) {
        if(!byTurret && screen == Screen.PLAYING) {
            totalShots--;
        }

        if(target.frame == 2) {
            return;
        }

        for(AstroTarget block : targets) {
            if(block.is("orangeBlock")) {
                block.opening = true;
                score += 5;
            }
        }

        target.frame = 2;
    }

    private void checkProgress() {
        if(levelCleared) {
            return;
        }

        if(levelId.equals(EXPERT_LEVEL) && hits == EXPERT_HITS) {
            addStamp(foundSecret && levelsStarted == EXPERT_START ? 62 : null);
            addStamp(59);
            winGame();
            return;
        }

        if(hits >= levelData.path("hits").asInt()) {
            clearLevel();
            return;
        }

        if(ammo <= 0 && !shotFlying) {
            restartOrLose();
        }
    }

    private void earnLevelStamps() {
        if(level != levelsStarted) {
            return;
        }

        int[] perfect = PERFECT_STAMPS.get(level);
        addStamp(LEVEL_STAMPS.get(level));
        addStamp(perfect != null && totalShots <= perfect[1] && !restarted ? perfect[0] : null);
    }

    private void clearLevel() {
        earnLevelStamps();
        levelCleared = true;
        score += Math.max(ammo, 0) * 10;
        ammo = 0;
        screen = Screen.MESSAGE;
        message = level == MEMBER_LEVEL && levelsStarted == MEMBER_LEVEL ? Message.MEMBER : Message.NEXT;
        messageTimer = MESSAGE_TIME;
    }
}
