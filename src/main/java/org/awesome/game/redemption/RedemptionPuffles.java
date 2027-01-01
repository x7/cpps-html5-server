package org.awesome.game.redemption;

import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.PuffleOperations;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.puffles.PuffleHelper;
import org.awesome.game.puffles.PuffleShop;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.puffles.modern.ModernPuffleShop;
import org.awesome.game.puffles.modern.PuffleCatalog;
import org.awesome.game.world.GameWorld;

public class RedemptionPuffles {
    public static boolean isKind(GameWorld world, int kind) {
        return world == GameWorld.OLD ? PuffleShop.isType(kind) : PuffleCatalog.getPuffle(kind) != null;
    }

    public static boolean hasRoom(GameWorld world, int userId) {
        if(world == GameWorld.OLD) {
            return PuffleOperations.getPuffles(world.getSchema(), userId).size() < PuffleShop.MAX_PUFFLES;
        }

        return ModernPuffleOperations.getPuffles(userId).size() < ModernPuffleManager.MAX_PUFFLES;
    }

    public static ErrorKey adopt(GameWorld world, PenguinData penguin, int kind, String name) {
        if(PuffleHelper.checkName(world, name) != null) {
            return ErrorKey.REDEMPTION_PUFFLE_INVALID;
        }

        Integer codeId = RedemptionOperations.takePuffle(world.getSchema(), penguin.getId(), kind);
        if(codeId == null) {
            return ErrorKey.REDEMPTION_CODE_ALREADY_REDEEMED;
        }

        if(addPuffle(world, penguin, kind, PuffleHelper.formatName(name)) != null) {
            return null;
        }

        RedemptionOperations.returnPuffle(world.getSchema(), penguin.getId(), codeId, kind);

        return ErrorKey.REDEMPTION_PUFFLES_MAX;
    }

    private static int[] addPuffle(GameWorld world, PenguinData penguin, int kind, String name) {
        if(world == GameWorld.OLD) {
            return PuffleShop.addPuffle(penguin, kind, name, 0);
        }

        int parent = PuffleCatalog.getPuffle(kind).path("parent").asInt(-1);

        return parent < 0 ? ModernPuffleShop.addPuffle(penguin, kind, 0, name, 0) : ModernPuffleShop.addPuffle(penguin, parent, kind, name, 0);
    }
}
