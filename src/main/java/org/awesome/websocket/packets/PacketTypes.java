package org.awesome.websocket.packets;

public enum PacketTypes {
    JOIN_SERVER("join_server"),
    JOIN_ROOM("join_room"),
    LEAVE_ROOM("leave_room"),
    MOVEMENT("player_movement"),
    PLAY_ANIMATION("play_animation"),
    STOP_ANIMATION("stop_animation"),
    PLAYER_CHAT("player_chat"),
    PLAYER_CHAT_DESTROY("player_chat_destroy"),
    THROW_SNOWBALL("throw_snowball"),
    UPDATE_CLOTHING("update_clothing"),
    GET_INVENTORY("get_inventory"),
    BUY_ITEM("buy_item"),
    GET_FRIENDS("get_friends"),
    FRIEND_REQUEST("friend_request"),
    FRIEND_ACCEPT("friend_accept"),
    FRIEND_REMOVE("friend_remove"),
    FRIEND_REJECT("friend_reject"),
    FRIEND_BEST("friend_best"),
    FIND_PLAYER("find_player"),
    GET_PLAYER("get_player"),
    GET_STAMPS("get_stamps"),
    GET_RECENT_STAMPS("get_recent_stamps"),
    GET_MAIL("get_mail"),
    SEND_MAIL("send_mail"),
    DELETE_MAIL("delete_mail"),
    DELETE_MAIL_FROM("delete_mail_from"),
    READ_MAIL("read_mail");

    private final String packetName;

    PacketTypes(String packetName) {
        this.packetName = packetName;
    }

    public String getPacketName() {
        return packetName;
    }
}
