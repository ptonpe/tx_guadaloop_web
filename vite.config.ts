import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const WIX_FEED_URL =
  process.env.WIX_FEED_URL ||
  "https://fatimayounus058.wixsite.com/texas-guadaloop-rese/blog-feed.xml";

const makeHeaders = () => ({
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/rss+xml; charset=utf-8",
});

const wixFeedDevProxy = (): Plugin => ({
  name: "guad-wix-feed-proxy",
  configureServer(server) {
    server.middlewares.use("/api/wix-feed", async (req, res) => {
      const headers = makeHeaders();

      if (req.method === "OPTIONS") {
        res.writeHead(204, headers);
        res.end();
        return;
      }

      if (req.method !== "GET") {
        res.writeHead(405, headers);
        res.end("Method not allowed");
        return;
      }

      try {
        const upstream = await fetch(WIX_FEED_URL, {
          headers: {
            Accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.8",
            "User-Agent": "GuadaloopResearchBlogSyncDev/1.0",
          },
        });

        const body = await upstream.text();
        res.writeHead(upstream.status, headers);
        res.end(body);
      } catch (error) {
        console.error("[vite:wix-feed-proxy] error", error);
        res.writeHead(500, headers);
        res.end("Proxy error");
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), wixFeedDevProxy()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
