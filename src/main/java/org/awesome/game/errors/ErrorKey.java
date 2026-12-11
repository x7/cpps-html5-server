package org.awesome.game.errors;

public enum ErrorKey {
    // Connection errors
    SERVER_CONNECTION_FAILED("server_connection_failed"),
    WEBSOCKET_CONNECTION_FAILED("websocket_connection_failed"),
    WEBSOCKET_DISCONNECTED("websocket_disconnected"),
    MULTI_CONNECTIONS("multi_connections"),
    TIME_OUT("time_out"),
    LOAD_ERROR("load_error"),
    DEFAULT_ERROR("default_error"),

    // Login errors
    LOGIN_NO_USERNAME_PROVIDED("login_no_username_provided"),
    LOGIN_NO_PASSWORD_PROVIDED("login_no_password_provided"),
    LOGIN_USERNAME_TOO_SHORT("login_username_too_short"),
    LOGIN_USERNAME_TOO_LONG("login_username_too_long"),
    LOGIN_PASSWORD_TOO_SHORT("login_password_too_short"),
    LOGIN_PASSWORD_TOO_LONG("login_password_too_long"),
    LOGIN_USERNAME_NOT_FOUND("login_username_not_found"),
    LOGIN_INFORMATION_DOESNT_MATCH("login_information_doesnt_match"),
    NAME_NOT_ALLOWED("name_not_allowed"),
    ACCOUNT_NOT_ACTIVATE("account_not_activate"),
    LOGIN_FAILED("login_failed"),
    LOGIN_FLOODING("login_flooding"),
    LOGIN_FLOODING_DAILY("login_flooding_daily"),
    PASSWORD_SAVE_PROMPT("password_save_prompt"),

    // Create penguin errors
    CREATE_TERMS("create_terms"),
    CREATE_NAME_MISSING("create_name_missing"),
    CREATE_NAME_SHORT("create_name_short"),
    CREATE_NAME_NUMBER("create_name_number"),
    CREATE_NAME_LETTER("create_name_letter"),
    CREATE_NAME_NOT_ALLOWED("create_name_not_allowed"),
    CREATE_NAME_TAKEN("create_name_taken"),
    CREATE_PASSWORDS_MATCH("create_passwords_match"),
    CREATE_PASSWORD_SHORT("create_password_short"),
    CREATE_PASSWORD_WEAK("create_password_weak"),
    CREATE_EMAIL_INVALID("create_email_invalid"),

    // Server and room errors
    SERVER_FULL("server_full"),
    ROOM_FULL("room_full"),
    GAME_FULL("game_full"),
    PLAYER_IN_ROOM("player_in_room"),
    IGLOO_CLOSED("igloo_closed"),

    // Moderation errors
    KICK("kick"),
    MODERATOR_BAN("moderator_ban"),
    GAME_CHEAT("game_cheat"),
    AUTO_BAN("auto_ban"),
    HACKING_AUTO_BAN("hacking_auto_ban"),
    BAN_DURATION("ban_duration"),
    BAN_FOREVER("ban_forever"),
    BAN_AN_HOUR("ban_an_hour"),

    // Play time errors
    TIME_WARNING("time_warning"),
    NO_PLAY_TIME("no_play_time"),
    PLAY_TIME_OVER("play_time_over"),
    OUT_PLAY_TIME("out_play_time"),
    GROUNDED("grounded"),

    // Shopping and items errors
    NOT_MEMBER("not_member"),
    NOT_ENOUGH_COINS("not_enough_coins"),
    NOT_ENOUGH_MEDALS("not_enough_medals"),
    ITEM_IN_HOUSE("item_in_house"),
    ITEM_NOT_EXIST("item_not_exist"),
    DUPLICATE_IGLOO("duplicate_igloo"),
    DUPLICATE_FLOOR("duplicate_floor"),

    // Buddies, puffles, igloo and stamps errors
    BUDDY_LIMIT("buddy_limit"),
    PUFFLE_LIMIT_M("puffle_limit_m"),
    PUFFLE_LIMIT_NM("puffle_limit_nm"),
    MAX_PUFFLE_CARE_ITEM("max_puffle_care_item"),
    MAX_PUFFLE_HAT_ITEM("max_puffle_hat_item"),
    MAX_IGLOO_FURNITURE_ERROR("max_igloo_furniture_error"),
    MAX_STAMPBOOK_COVER_ITEMS("max_stampbook_cover_items"),

    // Redemption errors
    REDEMPTION_CONNECTION_LOST("redemption_connection_lost"),
    REDEMPTION_ALREADY_HAVE_ITEM("redemption_already_have_item"),
    REDEMPTION_SERVER_FULL("redemption_server_full"),
    REDEMPTION_BOOK_ID_NOT_EXIST("redemption_book_id_not_exist"),
    REDEMPTION_BOOK_ALREADY_REDEEMED("redemption_book_already_redeemed"),
    REDEMPTION_WRONG_BOOK_ANSWER("redemption_wrong_book_answer"),
    REDEMPTION_BOOK_TOO_MANY_ATTEMPTS("redemption_book_too_many_attempts"),
    REDEMPTION_CODE_NOT_FOUND("redemption_code_not_found"),
    REDEMPTION_CODE_ALREADY_REDEEMED("redemption_code_already_redeemed"),
    REDEMPTION_TOO_MANY_ATTEMPTS("redemption_too_many_attempts"),
    REDEMPTION_CATALOG_NOT_AVAILABLE("redemption_catalog_not_available"),
    REDEMPTION_PUFFLES_MAX("redemption_puffles_max"),
    REDEMPTION_PUFFLE_INVALID("redemption_puffle_invalid"),
    REDEMPTION_PUFFLE_CODE_MAX("redemption_puffle_code_max"),
    REDEMPTION_CODE_TOO_SHORT("redemption_code_too_short"),
    REDEMPTION_CODE_TOO_LONG("redemption_code_too_long"),
    REDEMPTION_NO_EXCLUSIVE_REDEEMS("redemption_no_exclusive_redeems"),
    REDEMPTION_CODE_EXPIRED("redemption_code_expired"),

    // Room errors
    ROOM_NOT_AVAILABLE("room_not_available"),

    // Feature errors
    FEATURE_NOT_ADDED("feature_not_added");

    private final String key;

    ErrorKey(String key) {
        this.key = key;
    }

    public String getKey() {
        return this.key;
    }
}
