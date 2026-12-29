# cpps-html5-server

Unlike every other private server, we don't use Ruffle. Nothing here is the old Flash files running through an emulator. Every room, minigame, penguin and piece of clothing has been rebuilt from scratch in HTML5.

## Try it

If you wanna give it a try, head here:

* [Play Modern](https://fruitypenguin.com/modern), the 2015 island
* [Play Old](https://fruitypenguin.com/old), the 2011 island
* [Read the docs](https://fruitypenguin.com/docs) to host your own or add to it

## About

Most people won't be able to use tools like [Phaser Editor](https://phaser.io/editor) and [TexturePacker](https://www.codeandweb.com/texturepacker) because they're paid, so this project is built with free tools I made instead:

* [Phaser Editor](https://github.com/x7/Phaser-Editor), a scene editor for Phaser that runs in your browser
* [Atlas Packer](https://github.com/x7/Atlas-Packer), a texture packer that exports atlases Phaser can load

We support both the old and the modern version of the game inside 1 project. They're kept completely separate, each with its own client, servers and database tables:

* **Modern** lives in `client/src/modern` and is played at `/modern` (or a `modern.` subdomain)
* **Old** lives in `client/src/old` and is played at `/old` (or an `old.` subdomain)

Both are playable, and most minigames are on both. This is still a work in progress so expect things to be missing or a bit buggy.

## Setup

You'll need JDK 24, Node.js and a PostgreSQL database.

### Server

Fill in the `development` section of `config.json` (in the project root) with your database details and a `jwt_secret`. If the file isn't there it gets created the first time you run the server. The tables are made for you when it connects: one set in the `modern` schema and one in the `old` schema.

To run with the `production` section instead, change `environment` at the top of `Main.java` to `"production"`.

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

Open the link Vite gives you (usually http://localhost:5173) and you're good to go. Pick a version from the home page, or go straight to http://localhost:5173/modern or http://localhost:5173/old. The client expects the server on localhost:8080 so start that first.

The [docs](https://fruitypenguin.com/docs) cover the rest, like hosting it on your own domain, running more than one server and adding packets, items, rooms and minigames. They're also at http://localhost:5173/docs while the client is running.

## Credits

This project is made by [x7](https://github.com/x7). You're welcome to use it, but if you run it or take any part of it for your own project (rooms, minigames, code, atlases, anything), please credit me with a link back to [this repo](https://github.com/x7/cpps-html5-server). The game also prints a credit in the browser console, so please leave that line in.
