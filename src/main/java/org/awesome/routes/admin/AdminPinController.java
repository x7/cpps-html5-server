package org.awesome.routes.admin;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.PinOperations;
import org.awesome.dto.HiddenPin;
import org.awesome.dto.ItemData;
import org.awesome.dto.ModeratorData;
import org.awesome.game.items.Pins;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/admin/pins")
public class AdminPinController {
    private static final Set<String> PLAYER_ROOMS = Set.of("IglooScene", "BackyardScene");
    private static final int ROOM_WIDTH = 1520;
    private static final int ROOM_HEIGHT = 960;

    @GetMapping
    public ResponseEntity<?> getPins(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireAdmin(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String schema = gameWorld.getSchema();

        return AdminHelper.send(Map.of(
            "hidden", PinOperations.getHiddenPins(schema),
            "pins", PinOperations.getAllPins(schema),
            "rooms", getRooms(gameWorld),
            "today", LocalDate.now().toString()
        ));
    }

    @PostMapping
    public ResponseEntity<?> addPin(HttpServletRequest request, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String schema = gameWorld.getSchema();
        ItemData item = findPin(schema, RequestHelper.getInt(body, "item_id"));
        HiddenPin pin = readPin(gameWorld, item, body);
        if(!PinOperations.addPin(schema, pin)) {
            throw new AdminException("The pin wasn't saved, try again", HttpStatus.INTERNAL_SERVER_ERROR);
        }

        LogOperations.addLog(schema, admin.username(), "hide pin", item.name(), describe(gameWorld, pin));

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/{id}")
    public ResponseEntity<?> editPin(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String schema = gameWorld.getSchema();
        ItemData item = findPin(schema, RequestHelper.getInt(body, "item_id"));
        HiddenPin pin = readPin(gameWorld, item, body);
        if(!PinOperations.editPin(schema, id, pin)) {
            throw new AdminException("That pin isn't on the list anymore", HttpStatus.NOT_FOUND);
        }

        LogOperations.addLog(schema, admin.username(), "edit pin", item.name(), describe(gameWorld, pin));

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/{id}/delete")
    public ResponseEntity<?> deletePin(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        Integer itemId = PinOperations.deletePin(schema, id);
        if(itemId == null) {
            throw new AdminException("That pin isn't on the list anymore", HttpStatus.NOT_FOUND);
        }

        LogOperations.addLog(schema, admin.username(), "delete pin", InventoryOperations.getItem(schema, itemId).name(), "");

        return AdminHelper.sendSuccess();
    }

    private ItemData findPin(String schema, int itemId) {
        ItemData item = InventoryOperations.getItem(schema, itemId);
        if(item == null) {
            throw new AdminException("Pick a pin first", HttpStatus.BAD_REQUEST);
        }

        if(!Pins.isPin(item.id(), item.type())) {
            throw new AdminException(item.name() + " isn't a pin", HttpStatus.BAD_REQUEST);
        }

        return item;
    }

    private HiddenPin readPin(GameWorld world, ItemData item, Map<String, Object> body) {
        String room = RequestHelper.getString(body, "room");
        if(PLAYER_ROOMS.contains(room) || !readRooms(world).has(room)) {
            throw new AdminException("Pick a room", HttpStatus.BAD_REQUEST);
        }

        int x = RequestHelper.getInt(body, "x");
        int y = RequestHelper.getInt(body, "y");
        if(x < 0 || x > ROOM_WIDTH || y < 0 || y > ROOM_HEIGHT) {
            throw new AdminException("Click the spot in the room where the pin should be", HttpStatus.BAD_REQUEST);
        }

        LocalDate startsOn = readDate(body, "starts_on");
        LocalDate endsOn = readDate(body, "ends_on");
        if(endsOn.isBefore(startsOn)) {
            throw new AdminException("The last day can't be before the first day", HttpStatus.BAD_REQUEST);
        }

        return new HiddenPin(item.id(), room, x, y, startsOn, endsOn);
    }

    private LocalDate readDate(Map<String, Object> body, String key) {
        try {
            return LocalDate.parse(RequestHelper.getString(body, key));
        } catch(DateTimeParseException exception) {
            throw new AdminException("Pick a first and last day", HttpStatus.BAD_REQUEST);
        }
    }

    private JsonNode readRooms(GameWorld world) {
        return JsonUtil.readGameData(world == GameWorld.OLD ? "old/rooms.json" : "rooms.json");
    }

    private List<Map<String, String>> getRooms(GameWorld world) {
        return readRooms(world).properties().stream()
            .filter(room -> !PLAYER_ROOMS.contains(room.getKey()))
            .map(room -> Map.of("id", room.getKey(), "name", room.getValue().path("display_name").asText()))
            .sorted(Comparator.comparing(room -> room.get("name")))
            .toList();
    }

    private String describe(GameWorld world, HiddenPin pin) {
        String room = readRooms(world).path(pin.room()).path("display_name").asText();

        return room + ", " + pin.startsOn() + " to " + pin.endsOn();
    }
}
