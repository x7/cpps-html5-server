package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.BlogOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.dto.ModeratorData;
import org.awesome.game.world.GameWorld;
import org.awesome.util.PictureHelper;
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

import java.util.Map;

@RestController
@RequestMapping("/api/admin/blog")
public class AdminBlogController {
    private static final int POST_LIMIT = 60;
    private static final int MAX_TITLE_LENGTH = 80;
    private static final int MAX_MESSAGE_LENGTH = 5000;

    @GetMapping
    public ResponseEntity<?> getPosts(HttpServletRequest request, @RequestParam(defaultValue = "2147483647") int before, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireAdmin(request);

        return AdminHelper.send(BlogOperations.getPostsWithAuthors(GameWorld.fromName(world).getSchema(), before, POST_LIMIT));
    }

    @PostMapping
    public ResponseEntity<?> addPost(HttpServletRequest request, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        String title = readText(body, "title", MAX_TITLE_LENGTH);
        if(!BlogOperations.addPost(schema, title, readText(body, "message", MAX_MESSAGE_LENGTH), readPicture(body), admin.username())) {
            throw new AdminException("The post wasn't saved, try again", HttpStatus.INTERNAL_SERVER_ERROR);
        }

        LogOperations.addLog(schema, admin.username(), "add post", title, "");

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/{id}")
    public ResponseEntity<?> editPost(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        String title = readText(body, "title", MAX_TITLE_LENGTH);
        String message = readText(body, "message", MAX_MESSAGE_LENGTH);
        if(!BlogOperations.editPost(schema, id, title, message, readPicture(body), RequestHelper.getBoolean(body, "keep_picture"))) {
            throw new AdminException("That post doesn't exist anymore", HttpStatus.NOT_FOUND);
        }

        LogOperations.addLog(schema, admin.username(), "edit post", title, "");

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/{id}/delete")
    public ResponseEntity<?> deletePost(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        String title = BlogOperations.deletePost(schema, id);
        if(title == null) {
            throw new AdminException("That post doesn't exist anymore", HttpStatus.NOT_FOUND);
        }

        LogOperations.addLog(schema, admin.username(), "delete post", title, "");

        return AdminHelper.sendSuccess();
    }

    private String readText(Map<String, Object> body, String key, int maxLength) {
        String text = RequestHelper.getString(body, key).replace("\0", "").trim();
        if(text.isEmpty() || text.length() > maxLength) {
            throw new AdminException("The " + key + " has to be between 1 and " + maxLength + " characters", HttpStatus.BAD_REQUEST);
        }

        return text;
    }

    private byte[] readPicture(Map<String, Object> body) {
        String encoded = RequestHelper.getString(body, "picture");
        if(encoded.isEmpty()) {
            return null;
        }

        byte[] picture = PictureHelper.readPicture(encoded);
        if(picture == null) {
            throw new AdminException("That picture doesn't work, try another one", HttpStatus.BAD_REQUEST);
        }

        return picture;
    }
}
