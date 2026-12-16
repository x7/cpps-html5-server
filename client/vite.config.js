import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const GAMES = ["modern", "old"];
const SITE_PAGES = { "/": "home", "/docs": "docs", "/docs/": "docs" };

function findGame(path, host) {
    const name = path.split("/")[1];
    if(GAMES.includes(name) && (path === `/${name}` || path === `/${name}/`)) {
        return name;
    }

    const subdomain = host.split(".")[0];
    if(path === "/" && GAMES.includes(subdomain)) {
        return subdomain;
    }

    return null;
}

const sitePages = {
    name: "site-pages",
    enforce: "post",
    configureServer(server) {
        server.middlewares.use((request, response, next) => {
            const [path, query] = request.url.split("?");
            const game = findGame(path, request.headers.host ?? "");
            const search = query ? `?${query}` : "";
            const page = game ?? SITE_PAGES[path];
            if(page != null) {
                request.url = `/src/${page}/index.html` + search;
            }

            if(path.startsWith("/admin") && !path.includes(".") && path !== "/admin/") {
                request.url = "/admin/";
            }

            next();
        });
    },
    generateBundle(options, bundle) {
        for(const file of Object.values(bundle)) {
            file.fileName = file.fileName.replace(/^src\/home\/index\.html$/, "index.html").replace(/^src\/(\w+)\/index\.html$/, "$1/index.html");
        }
    }
};

export default defineConfig({
    plugins: [react(), sitePages],
    server: {
        proxy: {
            "/api/admin": "http://localhost:8080"
        }
    },
    build: {
        rollupOptions: {
            input: {
                ...Object.fromEntries(GAMES.map((game) => [game, `src/${game}/index.html`])),
                home: "src/home/index.html",
                docs: "src/docs/index.html",
                admin: "admin/index.html"
            }
        }
    }
});
