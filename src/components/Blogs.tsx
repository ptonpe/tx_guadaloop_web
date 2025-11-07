import React, { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { ArrowUpRight, Calendar, Loader2, RefreshCcw, Tag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePostHogTracking } from "@/hooks/usePostHogTracking";

type BlogPost = {
  id: string;
  title: string;
  publishedAt: string;
  excerpt: string;
  link: string;
  coverImage?: string;
  tags: string[];
};

const DEFAULT_FEED_URL =
  "https://fatimayounus058.wixsite.com/texas-guadaloop-rese/blog-feed.xml";
const DEFAULT_BASE_URL =
  "https://fatimayounus058.wixsite.com/texas-guadaloop-rese";

const BLOG_FEED_URL =
  import.meta.env.VITE_WIX_BLOG_FEED_URL?.trim() || DEFAULT_FEED_URL;
const BLOG_BASE_URL =
  import.meta.env.VITE_WIX_BLOG_BASE_URL?.replace(/\/$/, "") ||
  DEFAULT_BASE_URL;
const ARCHIVE_URL = `${BLOG_BASE_URL}/blog`;

const buildPostLink = (slug: string) => `${BLOG_BASE_URL}/post/${slug}`;

const FALLBACK_POSTS: BlogPost[] = [
  {
    id: "strategic-base-stations",
    title:
      "The Strategic Importance of Base Stations and Communication Systems within Hyperloops",
    publishedAt: "2024-09-12T00:00:00.000Z",
    excerpt:
      "Breaks down how base stations, RF coverage, and redundant comms layers keep Hyperloop pods synchronized with operations teams even at near-vacuum speeds.",
    link: buildPostLink(
      "the-strategic-importance-of-base-stations-and-communication-systems-within-hyperloops"
    ),
    tags: ["Systems", "Operations", "Comms"],
  },
  {
    id: "gaming-ai-pathfinding",
    title:
      "Pathfinding Beyond Maps: Lessons from Gaming AI for Hyperloop Design",
    publishedAt: "2024-09-03T00:00:00.000Z",
    excerpt:
      "Applies years of game-AI tooling—from nav meshes to heuristic cost maps—to route planning, pod scheduling, and congestion management inside tubes.",
    link: buildPostLink(
      "pathfinding-beyond-maps-lessons-from-gaming-ai-for-hyperloop-design"
    ),
    tags: ["AI", "Design", "Routing"],
  },
  {
    id: "rapid-depressurization",
    title: "Understanding Rapid Depressurization in Hyperloop Systems",
    publishedAt: "2024-08-26T00:00:00.000Z",
    excerpt:
      "Details what actually happens when a tube segment loses pressure, the physics behind the pressure wave, and the mitigation layers Guadaloop prototypes use.",
    link: buildPostLink(
      "understanding-rapid-depressurization-in-hyperloop-systems"
    ),
    tags: ["Safety", "Pressure", "Operations"],
  },
  {
    id: "mass-transit-decisions",
    title: "Factors in Mass Transit System Decisions",
    publishedAt: "2024-08-14T00:00:00.000Z",
    excerpt:
      "Frames Hyperloop alongside rail, BRT, and air corridors, highlighting financing models and policy levers that determine which system cities actually deploy.",
    link: buildPostLink("factors-in-mass-transit-system-decisions"),
    tags: ["Policy", "Planning", "Transit"],
  },
  {
    id: "innovative-findings",
    title: "Innovative Findings in Hyperloop Technology Research",
    publishedAt: "2024-08-05T00:00:00.000Z",
    excerpt:
      "A roundup of the latest lab discoveries across maglev packages, fail-safe braking, and power electronics that are informing Guadaloop’s next pod.",
    link: buildPostLink("innovative-findings-in-hyperloop-technology-research"),
    tags: ["Research", "Innovation", "Maglev"],
  },
];

const randomId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `post-${Math.random().toString(36).slice(2, 9)}`;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const parseWixFeed = (xml: string): BlogPost[] => {
  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return [];
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, "application/xml");
  const items = Array.from(doc.getElementsByTagName("item"));

  return items.map((item) => {
    const getText = (tagName: string) =>
      item.getElementsByTagName(tagName)?.[0]?.textContent?.trim() ?? "";

    const htmlBlock =
      getText("content:encoded") || getText("content") || getText("description");

    const extractImage = () => {
      if (!htmlBlock) return undefined;
      try {
        const htmlDoc = parser.parseFromString(htmlBlock, "text/html");
        const imgSrc =
          htmlDoc.querySelector("img")?.getAttribute("src") ?? undefined;
        return imgSrc || undefined;
      } catch {
        return undefined;
      }
    };

    const stripHtml = (value: string) => {
      if (!value) return "";
      try {
        const htmlDoc = parser.parseFromString(value, "text/html");
        return htmlDoc.body.textContent?.replace(/\s+/g, " ").trim() ?? "";
      } catch {
        return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
      }
    };

    const tags = Array.from(item.getElementsByTagName("category")).map((tag) =>
      tag.textContent?.trim() ?? ""
    );

    const publishedAt = getText("pubDate");
    const isoDate = publishedAt ? new Date(publishedAt).toISOString() : "";

    const excerpt = stripHtml(htmlBlock);
    const truncatedExcerpt =
      excerpt.length > 320 ? `${excerpt.slice(0, 317).trim()}…` : excerpt;

    const builtLink = (() => {
      const title = getText("title");
      const link = getText("link");
      if (link) return link;
      if (!title) return `${BLOG_BASE_URL}/blog`;
      const slug = slugify(title);
      return `${BLOG_BASE_URL}/post/${slug}`;
    })();

    return {
      id: getText("guid") || getText("link") || randomId(),
      title: getText("title"),
      excerpt: truncatedExcerpt,
      link: builtLink,
      coverImage: extractImage(),
      tags: tags.filter(Boolean),
      publishedAt: isoDate,
    };
  });
};

const fetchWixBlogPosts = async (): Promise<BlogPost[]> => {
  const response = await fetch(BLOG_FEED_URL, {
    headers: {
      Accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.8",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to load Wix blog feed (${response.status})`);
  }

  const xml = await response.text();
  return parseWixFeed(xml);
};

const Blogs = () => {
  const { trackPageView, trackEvent, trackExternalLink } = usePostHogTracking();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["wix-blog-posts"],
    queryFn: fetchWixBlogPosts,
    staleTime: 1000 * 60 * 10,
    refetchInterval: 1000 * 60 * 30,
  });

  useEffect(() => {
    trackPageView("research-blog");
  }, [trackPageView]);

  const posts = data?.length ? data : FALLBACK_POSTS;

  const tags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => set.add(tag)));
    return Array.from(set).sort();
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (!activeTag) return posts;
    return posts.filter((post) => post.tags.includes(activeTag));
  }, [posts, activeTag]);

  const hasFilter = Boolean(activeTag);
  const noMatches = hasFilter && filteredPosts.length === 0;
  const cardsToRender = noMatches ? [] : filteredPosts;
  const heroPost = posts[0];

  const handleOpenPost = (post: BlogPost) => {
    trackExternalLink(post.link, post.title);
    window.open(post.link, "_blank", "noopener,noreferrer");
  };

  const handleFilterChange = (tag: string | null) => {
    setActiveTag(tag);
    trackEvent("blog_tag_selected", { tag: tag ?? "all" });
  };

  const openHeroPost = () => {
    if (!heroPost) return;
    handleOpenPost(heroPost);
  };

  const openArchive = () => {
    trackExternalLink(ARCHIVE_URL, "wix_research_archive");
    window.open(ARCHIVE_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-black to-[#020617]" />
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-green-500/20 blur-[160px]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[200px]" />

        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 lg:flex-row">
          <div className="flex-1 space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-green-300">
              Research Dispatch
            </p>
            <h1 className="font-heading text-4xl leading-tight text-white md:text-5xl">
              Stay posted on our weekly blogs!
            </h1>
    
            <div className="flex flex-wrap gap-4">
              <Button
                className="bg-white text-black hover:bg-green-200"
                onClick={openHeroPost}
                disabled={!heroPost}
              >
                Read the latest update
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="border-white/30 text-black hover:bg-white/10"
                onClick={() => {
                  refetch();
                  trackEvent("blog_feed_refreshed");
                }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCcw className="mr-2 h-4 w-4" />
                )}
                Sync with Wix
              </Button>
            </div>
          </div>
          {heroPost && (
            <div className="flex-1 rounded-3xl bg-white/5 p-6 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-gray-400">
                Featured
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                {heroPost.title}
              </h2>
              <p className="mt-4 text-gray-300">{heroPost.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {heroPost.publishedAt
                    ? format(new Date(heroPost.publishedAt), "MMM d, yyyy")
                    : "Date TBC"}
                </span>
                <Button
                  variant="ghost"
                  className="text-white"
                  onClick={() => handleOpenPost(heroPost)}
                >
                  Open post
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-white">
              Research blogs
            </h3>
            <p className="text-sm text-gray-400">
              Pulled from Wix every 30 minutes, cached locally with fallback
              content.
            </p>
          </div>
          <Button
            variant="secondary"
            className="bg-white text-black hover:bg-white/90"
            onClick={openArchive}
          >
            View full archive
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                activeTag
                  ? "border-white/20 text-gray-400 hover:border-white/40 hover:text-white"
                  : "border-white bg-white text-black"
              )}
              onClick={() => handleFilterChange(null)}
            >
              <Tag className="h-4 w-4" />
              All topics
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                  activeTag === tag
                    ? "border-white bg-white text-black"
                    : "border-white/20 text-gray-300 hover:border-white/40 hover:text-white"
                )}
                onClick={() =>
                  handleFilterChange(activeTag === tag ? null : tag)
                }
              >
                <Tag className="h-4 w-4" />
                {tag}
              </button>
            ))}
          </div>
        )}

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {isLoading && (
            <div className="col-span-full flex items-center justify-center py-20 text-gray-400">
              <Loader2 className="mr-3 h-5 w-5 animate-spin" />
              Syncing with Wix…
            </div>
          )}

          {isError && (
            <div className="col-span-full rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-100">
              Could not sync with Wix right now. We are showing cached content –
              add <code className="text-white">VITE_WIX_BLOG_FEED_URL</code> to
              point at a proxy if your deployment needs custom CORS rules.
            </div>
          )}

          {noMatches && !isLoading && (
            <div className="col-span-full flex flex-col items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-200">
              <p className="text-lg font-semibold text-white">
                No posts match “{activeTag}” yet.
              </p>
              <p className="text-sm text-gray-300">
                Keep an eye on the Wix feed or clear the filter to return to the
                full archive.
              </p>
              <Button
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => handleFilterChange(null)}
              >
                Clear filter
              </Button>
            </div>
          )}

          {!isLoading &&
            cardsToRender.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent"
              >
                <div className="relative h-56 overflow-hidden bg-black/60">
                  {post.coverImage ? (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-500/20 to-blue-500/20 text-sm uppercase tracking-[0.3em] text-white/60">
                      GUAD RESEARCH
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-green-200">
                    <Calendar className="h-4 w-4" />
                    {post.publishedAt
                      ? format(new Date(post.publishedAt), "MMM d, yyyy")
                      : "New"}
                  </div>
                  <h4 className="text-2xl font-semibold text-white">
                    {post.title}
                  </h4>
                  <p className="flex-1 text-sm leading-relaxed text-gray-300">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    className="justify-start px-0 text-sm text-white hover:text-green-200"
                    onClick={() => handleOpenPost(post)}
                  >
                    Read on Wix
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </article>
            ))}
        </div>
      </section>
    </div>
  );
};

export default Blogs;
