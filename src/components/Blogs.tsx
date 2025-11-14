import React, { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { ArrowUpRight, Calendar, Tag } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePostHogTracking } from "@/hooks/usePostHogTracking";
import { blogPosts, BlogPost } from "@/data/blogPosts";

const Blogs = () => {
  const { trackPageView, trackEvent } = usePostHogTracking();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  useEffect(() => {
    trackPageView("research-blog");
  }, [trackPageView]);

  const posts = blogPosts;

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

  const handlePostSelect = (post: BlogPost, placement: string) => {
    trackEvent("blog_post_selected", { slug: post.slug, placement });
  };

  const handleFilterChange = (tag: string | null) => {
    setActiveTag(tag);
    trackEvent("blog_tag_selected", { tag: tag ?? "all" });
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
              {heroPost && (
                <Button
                  className="bg-white text-black hover:bg-green-200"
                  asChild
                  onClick={() => handlePostSelect(heroPost, "hero_button")}
                >
                  <Link to={`/blogs/${heroPost.slug}`}>
                    Read the latest update
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
              <Button
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
                onClick={() => trackEvent("blog_updates_subscribe_clicked")}
              >
                Get emailed updates
                <ArrowUpRight className="ml-2 h-4 w-4" />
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
                <Button variant="ghost" className="text-white" asChild>
                  <Link
                    to={`/blogs/${heroPost.slug}`}
                    onClick={() => handlePostSelect(heroPost, "hero_card")}
                  >
                    Open post
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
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
              Fresh insight from the teams building Guadaloop. Updated weekly.
            </p>
          </div>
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
          {noMatches && (
            <div className="col-span-full flex flex-col items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-200">
              <p className="text-lg font-semibold text-white">
                No posts match “{activeTag}” yet.
              </p>
              <p className="text-sm text-gray-300">
                Keep an eye on our upcoming drops or clear the filter to return
                to the full archive.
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

          {cardsToRender.map((post) => (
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
                <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
                  <span>{post.readingTime}</span>
                  <Button
                    variant="ghost"
                    className="justify-start px-0 text-sm text-white hover:text-green-200"
                    asChild
                  >
                    <Link
                      to={`/blogs/${post.slug}`}
                      onClick={() => handlePostSelect(post, "card")}
                    >
                      Read full story
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blogs;
