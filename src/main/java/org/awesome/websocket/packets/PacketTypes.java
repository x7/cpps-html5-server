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
    READ_MAIL("read_mail"),
    IGLOO_LOCK("igloo_lock"),
    GET_IGLOO_LIST("get_igloo_list"),
    BUY_IGLOO_ITEM("buy_igloo_item"),
    GET_FURNITURE_LIST("get_furniture_list"),
    UPDATE_IGLOO("update_igloo"),
    UPDATE_IGLOO_MUSIC("update_igloo_music"),
    UPDATE_IGLOO_FURNITURE("update_igloo_furniture"),
    GET_IGLOO_LAYOUTS("get_igloo_layouts"),
    UPDATE_IGLOO_LAYOUT("update_igloo_layout"),
    ADD_IGLOO_LAYOUT("add_igloo_layout"),
    REMOVE_IGLOO_LAYOUT("remove_igloo_layout"),
    ACTIVATE_IGLOO_LAYOUT("activate_igloo_layout"),
    LOCK_IGLOO_LAYOUT("lock_igloo_layout"),
    ADOPT_PUFFLE("adopt_puffle"),
    PUFFLE_CARE("puffle_care"),
    PUFFLE_INTERACT("puffle_interact"),
    PUFFLE_MOVE("puffle_move"),
    PUFFLE_FRAME("puffle_frame"),
    PUFFLE_WALK("puffle_walk"),
    PUFFLE("puffle"),
    BUY_PUFFLE_CARE_ITEM("buy_puffle_care_item"),
    RAINBOW_PUFFLE_QUEST("rainbow_puffle_quest"),
    REDEEM_CODE("redeem_code"),
    GET_BOOK_QUESTION("get_book_question"),
    SEND_BOOK_ANSWER("send_book_answer"),
    GET_NEWSPAPER("get_newspaper"),
    READ_NEWSPAPER("read_newspaper"),
    GET_WADDLES("get_waddles"),
    JOIN_WADDLE("join_waddle"),
    LEAVE_WADDLE("leave_waddle"),
    SLED_MOVE("sled_move"),
    LEAVE_SLED("leave_sled"),
    SLED_READY("sled_ready"),
    GET_TABLES("get_tables"),
    JOIN_TABLE("join_table"),
    LEAVE_TABLE("leave_table"),
    TABLE_MOVE("table_move");

    private final String packetName;

    PacketTypes(String packetName) {
        this.packetName = packetName;
    }

    public String getPacketName() {
        return packetName;
    }
}
