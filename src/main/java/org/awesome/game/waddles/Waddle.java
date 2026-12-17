package org.awesome.game.waddles;

import org.awesome.dto.Player;
import org.awesome.game.world.Server;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

public class Waddle {
    private final Server server;
    private final int id;
    private final String room;
    private final String game;
    private final Player[] seats;

    public Waddle(Server server, int id, String room, String game, int size) {
        this.server = server;
        this.id = id;
        this.room = room;
        this.game = game;
        this.seats = new Player[size];
    }

    public Server server() {
        return server;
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
        int seat = Arrays.asList(seats).indexOf(null);
        if(seat >= 0) {
            seats[seat] = player;
        }

        return seat;
    }

    public void stand(String username) {
        for(int seat = 0; seat < seats.length; seat++) {
            if(seats[seat] != null && seats[seat].getUsername().equals(username)) {
                seats[seat] = null;
            }
        }
    }

    public boolean isFull() {
        return !Arrays.asList(seats).contains(null);
    }

    public List<Player> empty() {
        List<Player> players = List.of(seats);
        Arrays.fill(seats, null);

        return players;
    }

    public List<Map<String, Object>> getSeats() {
        List<Map<String, Object>> takenSeats = new ArrayList<>();
        for(Player player : seats) {
            takenSeats.add(player == null ? null : Map.of("username", player.getUsername(), "displayName", player.getDisplayName(), "color", player.getColor()));
        }

        return takenSeats;
    }
}
