package org.awesome.game.waddles;

import org.awesome.dto.Player;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Waddle {
    private final int id;
    private final String room;
    private final String game;
    private final Player[] seats;

    public Waddle(int id, String room, String game, int size) {
        this.id = id;
        this.room = room;
        this.game = game;
        this.seats = new Player[size];
    }

    public int id() {
        return id;
    }

    public String room() {
        return room;
    }

    public String game() {
        return game;
    }

    public int sit(Player player) {
        for(int i = 0; i < seats.length; i++) {
            if(seats[i] == null) {
                seats[i] = player;
                return i;
            }
        }

        return -1;
    }

    public void stand(String username) {
        for(int i = 0; i < seats.length; i++) {
            if(seats[i] != null && seats[i].getUsername().equals(username)) {
                seats[i] = null;
            }
        }
    }

    public boolean isFull() {
        for(Player seat : seats) {
            if(seat == null) {
                return false;
            }
        }

        return true;
    }

    public List<Player> empty() {
        List<Player> players = new ArrayList<>(List.of(seats));
        Arrays.fill(seats, null);

        return players;
    }

    public List<Map<String, Object>> getSeats() {
        List<Map<String, Object>> ret = new ArrayList<>();
        for(Player seat : seats) {
            if(seat == null) {
                ret.add(null);
                continue;
            }

            Map<String, Object> info = new HashMap<>();
            info.put("username", seat.getUsername());
            info.put("displayName", seat.getDisplayName());
            ret.add(info);
        }

        return ret;
    }
}
