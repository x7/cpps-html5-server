# cpps-html5-server

Unlike every other private server, we don't use Ruffle. Nothing here is the old Flash files running through an emulator. Every room, minigame, penguin and piece of clothing has been rebuilt from scratch in HTML5.

Most people won't be able to use tools like [Phaser Editor](https://phaser.io/editor) and [TexturePacker](https://www.codeandweb.com/texturepacker) because they're paid, so this project is built with free tools I made instead:

* [Phaser Editor](https://github.com/x7/Phaser-Editor), a scene editor for Phaser that runs in your browser
* [Atlas Packer](https://github.com/x7/Atlas-Packer), a texture packer that exports atlases Phaser can load

We support both the old and the modern version of the game inside 1 project. They're kept completely separate, each with its own client, servers and database tables:

* **Modern** lives in `client/src/modern` and is played at `/modern` (or a `modern.` subdomain)
* **Old** lives in `client/src/old` and is played at `/old` (or an `old.` subdomain)

Old is only just getting started, so for now everything playable is in modern.

This is still a work in progress so expect things to be missing or a bit buggy.

## Setup

You'll need JDK 24, Node.js and a PostgreSQL database.

### Server

Fill in the `development` section of `src/main/java/org/awesome/config.json` with your database details and a `jwt_secret`. If the file isn't there it gets created the first time you run the server. The tables are made for you when it connects: one set in the `modern` schema and one in the `old` schema.

To run with the `production` section instead, set `CPPS_ENVIRONMENT=production` before starting the server.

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

Open the link Vite gives you (usually http://localhost:5173) and you're good to go. That takes you to the modern version, go to http://localhost:5173/old for the old one. The client expects the server on localhost:8080 so start that first.
