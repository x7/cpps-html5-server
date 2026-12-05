# cpps-html5-server

Unlike every other private server, we don't use Ruffle. Nothing here is the old Flash files running through an emulator. Every room, minigame, penguin and piece of clothing has been rebuilt from scratch in HTML5.

Most people won't be able to use tools like [Phaser Editor](https://phaser.io/editor) and [TexturePacker](https://www.codeandweb.com/texturepacker) because they're paid, so this project is built with free tools I made instead:

* [Phaser Editor](https://github.com/x7/Phaser-Editor), a scene editor for Phaser that runs in your browser
* [Atlas Packer](https://github.com/x7/Atlas-Packer), a texture packer that exports atlases Phaser can load

This is still a work in progress so expect things to be missing or a bit buggy.

## Setup

You'll need JDK 24, Node.js and a PostgreSQL database.

### Server

Fill in the `development` section of `src/main/java/org/awesome/config.json` with your database details and a `jwt_secret`. If the file isn't there it gets created the first time you run the server. The tables are made for you when it connects.

Then from the project folder run:

```
bash gradlew bootRun
```

It runs on port 8080.

### Client

```
cd client
npm install
npm run dev
```

Open the link Vite gives you (usually http://localhost:5173) and you're good to go. The client expects the server on localhost:8080 so start that first.
