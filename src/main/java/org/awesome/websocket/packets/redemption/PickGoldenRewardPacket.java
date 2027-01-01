package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.GoldenReward;
import org.awesome.dto.RedemptionCode;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.GoldenCode;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PICK_GOLDEN_REWARD, old = true)
public class PickGoldenRewardPacket extends CodePacket {
    @Override
    protected ErrorKey useCode(Packet packet, RedemptionCode code) {
        if(!code.golden()) {
            return ErrorKey.REDEMPTION_CODE_NOT_FOUND;
        }

        ErrorKey error = checkUsable(packet, code);
        if(error != null) {
            return error;
        }

        GoldenReward reward = GoldenCode.pickReward(packet.world(), packet.userId(), String.valueOf(packet.data().get("choice")));
        if(reward == null) {
            return ErrorKey.REDEMPTION_ALREADY_HAVE_ITEM;
        }

        error = claimAwards(packet, code.withAwards(reward.toAwards()));
        if(error != null) {
            return error;
        }

        GoldenCode.reachRank(packet.schema(), packet.userId(), reward);
        packet.reply(RedemptionHelper.REDEMPTION, Map.of("success", true, "goldenReward", reward));

        return null;
    }
}
