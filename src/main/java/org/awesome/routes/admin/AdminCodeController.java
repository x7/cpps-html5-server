package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.CodeOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.dto.CodeSettings;
import org.awesome.dto.ModeratorData;
import org.awesome.dto.RedemptionAwards;
import org.awesome.dto.RedemptionCode;
import org.awesome.game.redemption.CodeRewards;
import org.awesome.game.world.GameWorld;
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
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/codes")
public class AdminCodeController {
    private static final int MAX_COINS = 1000000;
    private static final int MAX_PICKS = 20;
    private static final RedemptionAwards NOTHING = new RedemptionAwards(List.of(), List.of(), List.of(), 0);

    @GetMapping
    public ResponseEntity<?> getCodes(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        List<Map<String, Object>> codes = CodeOperations.getCodes(schema);
        Map<Integer, String> itemNames = CodeOperations.getItemNames(schema, findItemIds(codes));
        codes.forEach(code -> code.put("rewards", CodeRewards.describeAll(itemNames, code)));

        return AdminHelper.send(Map.of("codes", codes, "today", LocalDate.now().toString()));
    }

    @SuppressWarnings("unchecked")
    private Set<Integer> findItemIds(List<Map<String, Object>> codes) {
        return codes.stream()
            .map(code -> (List<Integer>) code.get(CodeRewards.ITEMS))
            .flatMap(Collection::stream)
            .collect(Collectors.toSet());
    }

    @GetMapping("/rewards")
    public ResponseEntity<?> searchRewards(HttpServletRequest request, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireAdmin(request);
        if(search.isBlank()) {
            return AdminHelper.send(List.of());
        }

        return AdminHelper.send(CodeRewards.search(GameWorld.fromName(world), search.trim()));
    }

    @PostMapping
    public ResponseEntity<?> addCode(HttpServletRequest request, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String schema = gameWorld.getSchema();
        CodeSettings code = readCode(gameWorld, body, 0);
        if(!CodeOperations.addCode(schema, code)) {
            throw new AdminException("The code wasn't saved, try again", HttpStatus.INTERNAL_SERVER_ERROR);
        }

        LogOperations.addLog(schema, admin.username(), "add code", code.code(), describe(code));

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/{id}")
    public ResponseEntity<?> editCode(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String schema = gameWorld.getSchema();
        CodeSettings code = readCode(gameWorld, body, id);
        if(!CodeOperations.editCode(schema, id, code)) {
            throw new AdminException("That code isn't on the list anymore", HttpStatus.NOT_FOUND);
        }

        LogOperations.addLog(schema, admin.username(), "edit code", code.code(), describe(code));

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/{id}/delete")
    public ResponseEntity<?> deleteCode(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        String code = CodeOperations.deleteCode(schema, id);
        if(code == null) {
            throw new AdminException("That code isn't on the list anymore", HttpStatus.NOT_FOUND);
        }

        LogOperations.addLog(schema, admin.username(), "delete code", code, "");

        return AdminHelper.sendSuccess();
    }

    private CodeSettings readCode(GameWorld world, Map<String, Object> body, int id) {
        String code = RequestHelper.getString(body, "code").trim().toUpperCase();
        if(!code.matches("[A-Z0-9]{" + RedemptionCode.MIN_LENGTH + "," + RedemptionCode.MAX_LENGTH + "}")) {
            throw badRequest("A code is 8 to 16 letters and numbers");
        }

        if(CodeOperations.isTaken(world.getSchema(), code, id)) {
            throw badRequest("There is already a code " + code);
        }

        boolean golden = RequestHelper.getBoolean(body, "golden");
        RedemptionAwards awards = golden ? NOTHING : readAwards(world, body);
        int picks = golden ? 0 : readNumber(body, "picks", MAX_PICKS);
        if(!golden && awards.equals(NOTHING) && picks == 0) {
            throw badRequest("Pick something the code gives");
        }

        int maxUses = readNumber(body, "max_uses", Integer.MAX_VALUE);

        return new CodeSettings(code, golden, awards, picks, maxUses == 0 ? null : maxUses, readLastDay(body));
    }

    private RedemptionAwards readAwards(GameWorld world, Map<String, Object> body) {
        return new RedemptionAwards(
            readRewards(world, body, CodeRewards.ITEMS),
            readRewards(world, body, CodeRewards.CARDS),
            readRewards(world, body, CodeRewards.PUFFLES),
            readNumber(body, "coins", MAX_COINS)
        );
    }

    private List<Integer> readRewards(GameWorld world, Map<String, Object> body, String kind) {
        List<?> ids = body.get(kind) instanceof List<?> list ? list : List.of();
        if(!ids.stream().allMatch(id -> id instanceof Integer number && CodeRewards.isReward(world, kind, number))) {
            throw badRequest("One of the rewards isn't in the game");
        }

        return ids.stream().map(id -> (Integer) id).distinct().toList();
    }

    private int readNumber(Map<String, Object> body, String key, int max) {
        int number = RequestHelper.getInt(body, key);
        if(number > max) {
            throw badRequest("That number is too high, the most is " + max);
        }

        return Math.max(0, number);
    }

    private LocalDate readLastDay(Map<String, Object> body) {
        String day = RequestHelper.getString(body, "last_day");
        if(day.isEmpty()) {
            return null;
        }

        try {
            return LocalDate.parse(day);
        } catch(DateTimeParseException exception) {
            throw badRequest("Pick a real last day");
        }
    }

    private AdminException badRequest(String message) {
        return new AdminException(message, HttpStatus.BAD_REQUEST);
    }

    private String describe(CodeSettings code) {
        return code.golden() ? "golden" : "normal";
    }
}
