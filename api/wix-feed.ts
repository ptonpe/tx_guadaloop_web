const DEFAULT_FEED_URL =
  "https://fatimayounus058.wixsite.com/texas-guadaloop-rese/blog-feed.xml";

const responseHeaders = new Headers({
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/rss+xml; charset=utf-8",
  "Cache-Control": "s-maxage=900, stale-while-revalidate=3600",
});

const upstreamUrl = process.env.WIX_FEED_URL || DEFAULT_FEED_URL;

export const config = {
  runtime: "edge",
};

const handleOptions = () =>
  new Response(null, {
    status: 204,
    headers: responseHeaders,
  });

export default async function handler(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") {
    return handleOptions();
  }

  if (request.method !== "GET") {
    return new Response("Method not allowed", {
      status: 405,
      headers: responseHeaders,
    });
  }

  try {
    const upstream = await fetch(upstreamUrl, {
      headers: {
        Accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.8",
        "User-Agent": "GuadaloopResearchBlogSync/1.0",
      },
      cache: "no-store",
    });

    if (!upstream.ok) {
      return new Response(
        `Failed to fetch Wix feed (status ${upstream.status})`,
        {
          status: upstream.status,
          headers: responseHeaders,
        }
      );
    }

    const xml = await upstream.text();
    return new Response(xml, {
      status: 200,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("[wix-feed] proxy error", error);
    return new Response("Proxy error", {
      status: 500,
      headers: responseHeaders,
    });
  }
}
