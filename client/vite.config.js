import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const adminPages = {
    name: "admin-pages",
    configureServer(server) {
        server.middlewares.use((request, response, next) => {
            const path = request.url.split("?")[0];
            if(path.startsWith("/admin") && !path.includes(".") && path !== "/admin/") {
                request.url = "/admin/";
            }

            next();
        });
    }
};

export default defineConfig({
    plugins: [react(), adminPages],
    server: {
        proxy: {
            "/api/admin": "http://localhost:8080"
        }
    },
    build: {
        rollupOptions: {
            input: {
                game: "index.html",
                admin: "admin/index.html"
            }
        }
    }
});
