package org.awesome.routes.account.rename;

import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.SavedLoginOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.register.modern.RegisterController;
import org.awesome.util.RequestHelper;
import org.awesome.websocket.ServerRelay;
import org.awesome.websocket.events.Connect;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class RenameController {
    private static final GameWorld WORLD = GameWorld.MODERN;
    private static final String SCHEMA = WORLD.getSchema();

    @PostMapping("/api/rename")
    public ResponseEntity<?> rename(@RequestBody Map<String, Object> body) {
        String newUsername = RequestHelper.getString(body, "new_username").trim();
        ErrorKey nameError = RegisterController.checkName(newUsername);
        if(nameError != null) {
            return sendError(nameError);
        }

        if(PenguinOperations.getPenguinByUsername(SCHEMA, newUsername) != null) {
            return sendError(ErrorKey.CREATE_NAME_TAKEN);
        }

        PenguinData penguin = PenguinOperations.getPenguinByUsername(SCHEMA, RequestHelper.getString(body, "username"));
        if(penguin == null || !SavedLoginOperations.consumeSavedLogin(SCHEMA, penguin.getId(), RequestHelper.getString(body, "token"))) {
            return sendError(ErrorKey.LOGIN_FAILED);
        }

        String oldUsername = penguin.getUsername();
        Connect.disconnectEverywhere(WORLD.getUser(oldUsername));
        if(!PenguinOperations.changeDeniedUsername(SCHEMA, penguin.getId(), oldUsername, newUsername)) {
            return sendError(ErrorKey.DEFAULT_ERROR);
        }

        ServerRelay.reloadLogs(WORLD, newUsername);
        LogOperations.addLog(SCHEMA, newUsername, "change username", newUsername, oldUsername + " to " + newUsername);

        return new ApiResponse(Map.of("username", newUsername)).send();
    }

    private ResponseEntity<?> sendError(ErrorKey error) {
        return new ApiResponse(error, HttpStatus.BAD_REQUEST).send();
    }
}
