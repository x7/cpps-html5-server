export const ASSET_TYPES = Object.freeze({
    "FONT": "FONT",
    "BITMAP_FONT": "BITMAP_FONT",
    "JSON": "JSON",
    "AUDIO": "AUDIO",
    "MULTIATLAS": "MULTIATLAS",
    "ANIMATION": "ANIMATION",
    "IMAGE": "IMAGE",
    "VIDEO": "VIDEO"
});

export const ALLOWED_ASSET_EXTENSIONS = Object.freeze({
    "FONT": ["woff2", "woff", "tff", "ttf", "otf", "eot", "svg"],
    "BITMAP_FONT": ["png", "jpeg", "jpeg", "xml", "json", "fnt"],
    "JSON": ["json"],
    "AUDIO": ["mp3", "ogg", "wav", "m4a", "webm", "opus", "aac", "flac"],
    "MULTIATLAS": ["json"],
    "ANIMATION": ["json"],
    "IMAGE": ["png", "jpg", "jpeg", "gif", "bmp", "webp", "svg"],
    "VIDEO": ["mp4"]
});