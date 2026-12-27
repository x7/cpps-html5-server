package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.SubmissionOperations;
import org.awesome.dto.ModeratorData;
import org.awesome.game.world.GameWorld;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/submissions")
public class AdminNewspaperController {
    private static final int SUBMISSION_LIMIT = 60;

    @GetMapping
    public ResponseEntity<?> getSubmissions(HttpServletRequest request, @RequestParam(defaultValue = "false") boolean handled,
                                            @RequestParam(defaultValue = "2147483647") int before, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(SubmissionOperations.getSubmissions(GameWorld.fromName(world).getSchema(), handled, before, SUBMISSION_LIMIT));
    }

    @GetMapping("/count")
    public ResponseEntity<?> countSubmissions(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(Map.of("total", SubmissionOperations.countOpen(GameWorld.fromName(world).getSchema())));
    }

    @GetMapping("/{id}/picture")
    public ResponseEntity<?> getPicture(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);
        byte[] picture = SubmissionOperations.getPicture(GameWorld.fromName(world).getSchema(), id);
        if(picture == null) {
            throw new AdminException("Picture not found", HttpStatus.NOT_FOUND);
        }

        return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).cacheControl(CacheControl.noStore()).body(picture);
    }

    @PostMapping("/{id}/handle")
    public ResponseEntity<?> handleSubmission(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        String schema = GameWorld.fromName(world).getSchema();
        String username = SubmissionOperations.handleSubmission(schema, id, moderator.username());
        if(username == null) {
            throw new AdminException("Someone already read that one", HttpStatus.BAD_REQUEST);
        }

        LogOperations.addLog(schema, moderator.username(), "read submission", username, "");

        return AdminHelper.sendSuccess();
    }
}
