package org.awesome.game.music;

import org.awesome.database.operations.MusicTrackOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

public class DanceClubPlaylist {
    private static final String ROOM = "DanceClubScene";
    private static final int QUEUE_SIZE = 4;
    private static final int PAUSE = 2000;
    private static final int ROOM_MUSIC_TIME = 126_000;

    private static final Map<Server, DanceClubPlaylist> playlists = new ConcurrentHashMap<>();
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    private final Server server;
    private ScheduledFuture<?> nextTrack;
    private int trackId;
    private int plays;
    private boolean isResting;

    private DanceClubPlaylist(Server server) {
        this.server = server;
    }

    public static DanceClubPlaylist get(Server server) {
        return playlists.computeIfAbsent(server, DanceClubPlaylist::new);
    }

    public synchronized void join(String username) {
        if(getListeners().stream().noneMatch(player -> player.getUsername().equals(username))) {
            return;
        }

        List<Map<String, Object>> tracks = getTracks();
        if(needsNext(tracks)) {
            playNext();
            return;
        }

        send(username, tracks);
    }

    public synchronized void refresh() {
        List<Map<String, Object>> tracks = getTracks();
        if(needsNext(tracks)) {
            playNext();
            return;
        }

        sendToListeners(tracks);
    }

    private boolean needsNext(List<Map<String, Object>> tracks) {
        if(nextTrack == null || nextTrack.isDone()) {
            return !tracks.isEmpty();
        }

        if(isResting && tracks.size() > 1) {
            return true;
        }

        return tracks.stream().noneMatch(track -> getId(track) == trackId);
    }

    private synchronized void finishTrack() {
        List<Map<String, Object>> tracks = getTracks();
        if(getListeners().isEmpty() || tracks.size() != 1 || getId(tracks.get(0)) != trackId) {
            playNext();
            return;
        }

        // the only track, the room's own music plays before it comes back
        isResting = true;
        nextTrack = timer.schedule(this::playNext, ROOM_MUSIC_TIME, TimeUnit.MILLISECONDS);
        sendToListeners(tracks);
    }

    private synchronized void playNext() {
        stop();
        if(getListeners().isEmpty()) {
            return;
        }

        List<Map<String, Object>> tracks = getTracks();
        if(!tracks.isEmpty()) {
            trackId = getId(tracks.get(findNext(tracks)));
            plays++;
            nextTrack = timer.schedule(this::finishTrack, getDuration() + PAUSE, TimeUnit.MILLISECONDS);
        }

        sendToListeners(tracks);
    }

    private void stop() {
        if(nextTrack != null) {
            nextTrack.cancel(false);
        }

        nextTrack = null;
        isResting = false;
    }

    private int findNext(List<Map<String, Object>> tracks) {
        for(int i = 0; i < tracks.size(); i++) {
            if(getId(tracks.get(i)) > trackId) {
                return i;
            }
        }

        return 0;
    }

    private int getDuration() {
        Map<String, Object> track = MusicTrackOperations.getSong(getSchema(), trackId);

        return track == null ? 0 : SongFormat.getDuration((String) track.get("song"));
    }

    private int getPosition(String username, List<Map<String, Object>> queue) {
        for(int i = queue.size() - 1; i >= 0; i--) {
            if(username.equals(queue.get(i).get("username"))) {
                return i + 1;
            }
        }

        return 0;
    }

    private void sendToListeners(List<Map<String, Object>> tracks) {
        for(Player listener : getListeners()) {
            send(listener.getUsername(), tracks);
        }
    }

    private void send(String username, List<Map<String, Object>> tracks) {
        int current = findTrack(tracks);
        List<Map<String, Object>> queue = new ArrayList<>(tracks.subList(current, tracks.size()));
        queue.addAll(tracks.subList(0, current));

        int position = getPosition(username, queue);
        List<Map<String, Object>> shown = isResting ? List.of() : queue.subList(0, Math.min(QUEUE_SIZE, queue.size()));
        for(Map<String, Object> track : shown) {
            track.computeIfAbsent("look", key -> getLook((String) track.get("username")));
        }

        if(!shown.isEmpty()) {
            shown.get(0).put("canLike", MusicTrackOperations.canLike(getSchema(), username, getId(shown.get(0))));
        }

        Messenger.sendToPlayer(server.getWorld(), username, "dance_club_playlist", Map.of("tracks", shown, "position", position, "plays", plays));
    }

    private Map<String, Object> getLook(String username) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(getSchema(), username);

        return Map.of("color", penguin.getColor(), "items", penguin.getItems());
    }

    private int findTrack(List<Map<String, Object>> tracks) {
        for(int i = 0; i < tracks.size(); i++) {
            if(getId(tracks.get(i)) == trackId) {
                return i;
            }
        }

        return 0;
    }

    private Collection<Player> getListeners() {
        Room room = server.getRoomManager().getRoom(ROOM);

        return room == null ? List.of() : room.getPlayers();
    }

    private List<Map<String, Object>> getTracks() {
        return MusicTrackOperations.getPlaylist(getSchema(), server.getId());
    }

    private String getSchema() {
        return server.getWorld().getSchema();
    }

    private static int getId(Map<String, Object> track) {
        return ((Number) track.get("id")).intValue();
    }
}
