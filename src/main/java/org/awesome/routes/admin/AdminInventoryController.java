package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.AdminOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.ModeratorData;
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

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/players/{id}")
public class AdminInventoryController {
    @GetMapping("/inventory")
    public ResponseEntity<?> getInventory(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "0") int type, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);
        String schema = GameWorld.fromName(world).getSchema();
        int total = AdminOperations.countInventory(schema, id, type, search.trim());
        int pages = AdminHelper.countPages(total, AdminOperations.ITEMS_PER_PAGE);
        int currentPage = Math.clamp(page, 1, pages);

        return AdminHelper.send(Map.of(
            "items", AdminOperations.searchInventory(schema, id, type, search.trim(), currentPage),
            "counts", AdminOperations.getInventoryCounts(schema, id),
            "total", total,
            "page", currentPage,
            "pages", pages
        ));
    }

    @GetMapping("/items")
    public ResponseEntity<?> searchItems(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireAdmin(request);
        if(search.isBlank()) {
            return AdminHelper.send(List.of());
        }

        return AdminHelper.send(AdminOperations.searchItems(GameWorld.fromName(world).getSchema(), id, search.trim()));
    }

    @PostMapping("/inventory/add")
    public ResponseEntity<?> giveItem(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        String username = AdminHelper.findUsername(schema, id);
        ItemData item = InventoryOperations.getItem(schema, RequestHelper.getInt(body, "itemId"));
        if(item == null) {
            throw new AdminException("That item doesnt exist", HttpStatus.BAD_REQUEST);
        }

        if(InventoryOperations.hasItem(schema, id, item.id(), item.type())) {
            throw new AdminException("They already own that item", HttpStatus.BAD_REQUEST);
        }

        InventoryOperations.addItem(schema, id, item.id(), item.type());
        LogOperations.addLog(schema, moderator.username(), "give item", username, describeItem(item));

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/inventory/remove")
    public ResponseEntity<?> removeItem(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        String username = AdminHelper.findUsername(schema, id);
        ItemData item = InventoryOperations.getItem(schema, RequestHelper.getInt(body, "itemId"));
        if(item == null || !InventoryOperations.hasItem(schema, id, item.id(), item.type())) {
            throw new AdminException("They dont own that item", HttpStatus.BAD_REQUEST);
        }

        AdminOperations.removeItem(schema, id, item.id());
        AdminOperations.unequipItem(schema, id, item.id(), item.type());
        LogOperations.addLog(schema, moderator.username(), "remove item", username, describeItem(item));

        return AdminHelper.sendSuccess();
    }

    private String describeItem(ItemData item) {
        return item.name() + " (#" + item.id() + ")";
    }
}
