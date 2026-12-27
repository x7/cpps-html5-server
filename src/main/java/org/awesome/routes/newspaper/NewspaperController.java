package org.awesome.routes.newspaper;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.auth.PlayerTokens;
import org.awesome.database.operations.SubmissionOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.game.errors.ErrorKey;
import org.awesome.util.PictureHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Set;

@RestController
public class NewspaperController {
    private static final Set<String> TEXT_KINDS = Set.of("question", "joke", "riddle", "joke_or_riddle", "poem", "tip", "review", "other");
    private static final Set<String> PICTURE_KINDS = Set.of("comic", "puzzle");
    private static final int MAX_MESSAGE_LENGTH = 800;

    @PostMapping("/api/newspaper")
    public ResponseEntity<?> submit(@RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authorization, @RequestBody Map<String, Object> body) {
        PlayerPrincipal player = PlayerTokens.readAuthorization(authorization);
        if(player == null) {
            return new ApiResponse(ErrorKey.LOGIN_FAILED, HttpStatus.UNAUTHORIZED).send();
        }

        String kind = RequestHelper.getString(body, "kind");
        if(PICTURE_KINDS.contains(kind)) {
            return submitPicture(player, kind, RequestHelper.getString(body, "picture"));
        }

        String message = RequestHelper.getString(body, "message").replace("\0", "").trim();
        if(message.isEmpty()) {
            return sendError(ErrorKey.NEWSPAPER_EMPTY);
        }

        if(!TEXT_KINDS.contains(kind) || message.length() > MAX_MESSAGE_LENGTH) {
            return sendError(ErrorKey.DEFAULT_ERROR);
        }

        return save(player, kind, message, null);
    }

    private ResponseEntity<?> submitPicture(PlayerPrincipal player, String kind, String encodedPicture) {
        byte[] picture = PictureHelper.readPicture(encodedPicture);
        if(picture == null) {
            return sendError(ErrorKey.NEWSPAPER_PICTURE);
        }

        return save(player, kind, "", picture);
    }

    private ResponseEntity<?> save(PlayerPrincipal player, String kind, String message, byte[] picture) {
        if(!SubmissionOperations.addSubmission(player.world().getSchema(), player.id(), kind, message, picture)) {
            return new ApiResponse(ErrorKey.NEWSPAPER_LIMIT, HttpStatus.TOO_MANY_REQUESTS).send();
        }

        return new ApiResponse(Map.of()).send();
    }

    private ResponseEntity<?> sendError(ErrorKey error) {
        return new ApiResponse(error, HttpStatus.BAD_REQUEST).send();
    }
}
