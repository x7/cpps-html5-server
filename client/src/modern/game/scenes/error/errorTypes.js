// Connection errors start here
export const FAILED_TO_CONNECT_TO_SERVER = "server_connection_failed";
export const WEBSOCKET_CONNECTION_FAILED = "websocket_connection_failed";
export const WEBSOCKET_DISONNECTED = "websocket_disconnected";
export const SERVER_SHUTDOWN = "server_shutdown";
export const MULTI_CONNECTIONS = "multi_connections";
export const TIME_OUT = "time_out";
export const SESSION_EXPIRED = "session_expired";
export const LOAD_ERROR = "load_error";
export const DEFAULT_ERROR = "default_error";
// Connection errors end here

// Login errors start here
export const LOGIN_NO_USERNAME_PROVIDED = "login_no_username_provided";
export const LOGIN_NO_PASSWORD_PROVIDED = "login_no_password_provided";
export const LOGIN_USERNAME_TOO_SHORT = "login_username_too_short";
export const LOGIN_USERNAME_TOO_LONG = "login_username_too_long";
export const LOGIN_PASSWORD_TOO_SHORT = "login_password_too_short";
export const LOGIN_PASSWORD_TOO_LONG = "login_password_too_long";
export const LOGIN_USERNAME_NOT_FOUND = "login_username_not_found";
export const LOGIN_INFORMATION_DOESNT_MATCH = "login_information_doesnt_match";
export const NAME_NOT_ALLOWED = "name_not_allowed";
export const USERNAME_DENIED = "username_denied";
export const ACCOUNT_NOT_ACTIVATE = "account_not_activate";
export const LOGIN_FAILED = "login_failed";
export const LOGIN_FLOODING = "login_flooding";
export const LOGIN_FLOODING_DAILY = "login_flooding_daily";
export const PASSWORD_SAVE_PROMPT = "password_save_prompt";
// Login errors end here

// Server and room errors start here
export const SERVER_FULL = "server_full";
export const ROOM_FULL = "room_full";
export const GAME_FULL = "game_full";
export const PLAYER_IN_ROOM = "player_in_room";
// Server and room errors end here

// Moderation errors start here
export const KICK = "kick";
export const MODERATOR_BAN = "moderator_ban";
export const GAME_CHEAT = "game_cheat";
export const AUTO_BAN = "auto_ban";
export const HACKING_AUTO_BAN = "hacking_auto_ban";
export const BAN_DURATION = "ban_duration";
export const BAN_FOREVER = "ban_forever";
export const BAN_AN_HOUR = "ban_an_hour";
// Moderation errors end here

// Play time errors start here
export const TIME_WARNING = "time_warning";
export const NO_PLAY_TIME = "no_play_time";
export const PLAY_TIME_OVER = "play_time_over";
export const OUT_PLAY_TIME = "out_play_time";
export const GROUNDED = "grounded";
// Play time errors end here

// Shopping and items errors start here
export const NOT_MEMBER = "not_member";
export const NOT_ENOUGH_COINS = "not_enough_coins";
export const NOT_ENOUGH_MEDALS = "not_enough_medals";
export const ITEM_IN_HOUSE = "item_in_house";
export const ITEM_NOT_EXIST = "item_not_exist";
export const ALL_POWER_CARDS = "all_power_cards";
// Shopping and items errors end here

// Buddies, puffles, igloo and stamps errors start here
export const BUDDY_LIMIT = "buddy_limit";
export const BUDDY_LIMIT_OTHER = "buddy_limit_other";
export const PUFFLE_LIMIT_M = "puffle_limit_m";
export const PUFFLE_LIMIT_NM = "puffle_limit_nm";
export const IGLOO_PUFFLE_LIMIT = "igloo_puffle_limit";
export const MAX_IGLOO_FURNITURE_ERROR = "max_igloo_furniture_error";
export const MAX_STAMPBOOK_COVER_ITEMS = "max_stampbook_cover_items";
// Buddies, puffles, igloo and stamps errors end here

// Redemption errors start here
export const REDEMPTION_CONNECTION_LOST = "redemption_connection_lost";
export const REDEMPTION_ALREADY_HAVE_ITEM = "redemption_already_have_item";
export const REDEMPTION_SERVER_FULL = "redemption_server_full";
export const REDEMPTION_BOOK_ID_NOT_EXIST = "redemption_book_id_not_exist";
export const REDEMPTION_BOOK_ALREADY_REDEEMED = "redemption_book_already_redeemed";
export const REDEMPTION_WRONG_BOOK_ANSWER = "redemption_wrong_book_answer";
export const REDEMPTION_BOOK_TOO_MANY_ATTEMPTS = "redemption_book_too_many_attempts";
export const REDEMPTION_CODE_NOT_FOUND = "redemption_code_not_found";
export const REDEMPTION_CODE_ALREADY_REDEEMED = "redemption_code_already_redeemed";
export const REDEMPTION_TOO_MANY_ATTEMPTS = "redemption_too_many_attempts";
export const REDEMPTION_CATALOG_NOT_AVAILABLE = "redemption_catalog_not_available";
export const REDEMPTION_PUFFLES_MAX = "redemption_puffles_max";
export const REDEMPTION_PUFFLE_INVALID = "redemption_puffle_invalid";
export const REDEMPTION_PUFFLE_CODE_MAX = "redemption_puffle_code_max";
export const REDEMPTION_CODE_TOO_SHORT = "redemption_code_too_short";
export const REDEMPTION_CODE_TOO_LONG = "redemption_code_too_long";
export const REDEMPTION_NO_EXCLUSIVE_REDEEMS = "redemption_no_exclusive_redeems";
export const REDEMPTION_CODE_EXPIRED = "redemption_code_expired";
// Redemption errors end here

// Room errors start here
export const ROOM_NOT_AVAILABLE = "room_not_available";
export const IGLOO_CLOSED = "igloo_closed";
// Room errors end here

// Feature errors start here
export const FEATURE_NOT_ADDED = "feature_not_added";
// Feature errors end here