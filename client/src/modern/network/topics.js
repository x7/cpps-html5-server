export const CLIENT_TOPIC = '/client';
const serverName = '/server';

// Client Side Packets start here
export const CLIENT_LEAVE_ROOM = 'leave_room';
export const CLIENT_MOVE_TOPIC = 'player_movement';
export const CLIENT_ADD_PLAYER = 'add_player';
export const CLIENT_CHAT = 'player_chat';
export const CLIENT_PLAY_ANIMATION = 'play_animation';
export const CLIENT_STOP_ANIMATION = 'stop_animation';
export const CLIENT_THROW_SNOWBALL = 'throw_snowball';
export const CLIENT_DISCONNECT = 'disconnect';
export const CLIENT_UPDATE_CLOTHING = 'update_clothing';
export const CLIENT_UPDATE_WADDLE = 'update_waddle';
export const CLIENT_UPDATE_TABLE = 'update_table';
export const CLIENT_PUCK_MOVE = 'puck_move';
// Client Side Packets end here

// Server Side packets start here
export const SERVER_VERIFY_PACKET = `${serverName}/gateway`;
// Server Side packets end here