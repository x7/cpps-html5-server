package org.awesome.game.cardjitsu.fire;

import org.awesome.game.cardjitsu.AnimationWatch;
import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardPlayer;
import org.awesome.game.cardjitsu.DealtCard;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

public class FirePlayer extends CardPlayer {
    private static final int HAND_SIZE = 5;
    private static final int START_ENERGY = 6;

    private final AnimationWatch animations = new AnimationWatch();
    private int energy = START_ENERGY;
    private int wonEnergy;
    private boolean lostEnergy;
    private int space;
    private int place;
    private boolean synced;

    public FirePlayer(String username, String displayName, int userId, int seat, int color, int rank, List<Card> deck, int space) {
        super(username, displayName, userId, seat, color, rank, deck);
        this.space = space;
    }

    public AnimationWatch animations() {
        return animations;
    }

    public int energy() {
        return energy;
    }

    public void winEnergy() {
        energy++;
        wonEnergy++;
    }

    public void loseEnergy() {
        energy--;
        lostEnergy = true;
    }

    public int wonEnergy() {
        return wonEnergy;
    }

    public boolean hasLostEnergy() {
        return lostEnergy;
    }

    public int space() {
        return space;
    }

    public void setSpace(int space) {
        this.space = space;
    }

    public int place() {
        return place;
    }

    public void setPlace(int place) {
        this.place = place;
    }

    public boolean isPlaying() {
        return place == 0;
    }

    public boolean isSynced() {
        return synced;
    }

    public void setSynced(boolean synced) {
        this.synced = synced;
    }

    public void fillHand() {
        for(int slot = 0; slot < HAND_SIZE; slot++) {
            if(hand().containsKey(slot)) {
                continue;
            }

            Card card = drawCard();
            if(card != null) {
                hand().put(slot, new DealtCard(slot, card));
            }
        }
    }

    public List<String> getHandData() {
        return hand().values().stream().map(DealtCard::toData).toList();
    }

    public boolean canPlay(int slot, String trump) {
        DealtCard card = hand().get(slot);
        if(card == null) {
            return false;
        }

        return trump == null || card.card().element().equals(trump) || !hasElement(trump);
    }

    private boolean hasElement(String element) {
        return hand().values().stream().anyMatch(card -> card.card().element().equals(element));
    }

    public int getRandomSlot(String trump) {
        List<Integer> slots = hand().keySet().stream().filter(slot -> canPlay(slot, trump)).toList();

        return slots.get(ThreadLocalRandom.current().nextInt(slots.size()));
    }

    @Override
    public Map<String, Object> toMap() {
        Map<String, Object> info = new HashMap<>(super.toMap());
        info.put("energy", energy);
        info.put("space", space);
        info.put("sensei", isBot());

        return info;
    }
}
