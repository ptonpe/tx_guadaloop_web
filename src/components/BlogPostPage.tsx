import React, { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { format } from "date-fns";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";

import { blogPosts } from "@/data/blogPosts";
import { Button } from "@/components/ui/button";
import { usePostHogTracking } from "@/hooks/usePostHogTracking";

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { trackPageView, trackEvent } = usePostHogTracking();

  const post = useMemo(
    () => blogPosts.find((entry) => entry.slug === slug),
    [slug]
  );

  useEffect(() => {
    if (slug) {
      trackPageView(`blog-${slug}`);
    }
  }, [slug, trackPageView]);

  useEffect(() => {
    if (post) {
      trackEvent("blog_post_opened", { slug: post.slug });
    }
  }, [post, trackEvent]);

  if (!post) {
    return (
      <div className="bg-black text-white min-h-[80vh] flex flex-col items-center justify-center px-6">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
          Research Dispatch
        </p>
        <h1 className="mt-4 text-3xl font-semibold">Post not found</h1>
        <p className="mt-2 text-gray-400 max-w-xl text-center">
          The article you’re trying to read may have moved. Head back to the
          blog hub to see everything we have published lately.
        </p>
        <Button
          variant="secondary"
          className="mt-6 bg-white text-black hover:bg-white/90"
          asChild
        >
          <Link to="/blogs">Return to blogs</Link>
        </Button>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter((entry) => entry.id !== post.id)
    .slice(0, 2);

  return (
    <article className="bg-black text-white">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <Button variant="ghost" className="mb-6 px-0 text-gray-300" asChild>
          <Link to="/blogs" className="inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to all blogs
          </Link>
        </Button>
        <p className="text-xs uppercase tracking-[0.4em] text-green-300">
          Research Dispatch
        </p>
        <h1 className="mt-4 text-4xl font-heading leading-tight">{post.title}</h1>
        <p className="mt-4 text-lg text-gray-300">{post.excerpt}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-400">
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {format(new Date(post.publishedAt), "MMM d, yyyy")}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {post.readingTime}
          </span>
          <span className="inline-flex items-center gap-2">
            <Tag className="h-4 w-4" />
            {post.tags.join(" • ")}
          </span>
        </div>
      </div>

      {post.coverImage && (
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="overflow-hidden rounded-3xl border border-white/5">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      <div className="mx-auto mt-10 max-w-3xl space-y-10 px-6 pb-16">
        {post.sections.map((section, index) => (
          <section key={`${post.slug}-${index}`} className="space-y-4">
            {section.title && (
              <h2 className="text-2xl font-semibold text-white">
                {section.title}
              </h2>
            )}
            {section.body.map((paragraph, idx) => (
              <p key={`${post.slug}-${index}-${idx}`} className="text-gray-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
            {section.callout && (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-green-200">
                {section.callout}
              </div>
            )}
            {section.image && (
              <figure className="mt-4 space-y-3">
                <img
                  src={section.image.src}
                  alt={section.image.alt}
                  className="w-full rounded-2xl border border-white/5 object-cover"
                />
                <figcaption className="text-xs uppercase tracking-[0.3em] text-gray-500">
                  {section.image.alt}
                </figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>

      {relatedPosts.length > 0 && (
        <div className="border-t border-white/5 bg-gradient-to-br from-white/5 via-transparent to-black/60">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <div className="flex flex-col gap-2">
              <p className="text-sm uppercase tracking-[0.3em] text-gray-400">
                Keep reading
              </p>
              <h3 className="text-3xl font-semibold text-white">
                More from Guadaloop Research
              </h3>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedPosts.map((entry) => (
                <Link
                  key={entry.id}
                  to={`/blogs/${entry.slug}`}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-white/30"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-green-200">
                    {format(new Date(entry.publishedAt), "MMM d, yyyy")}
                  </p>
                  <h4 className="mt-2 text-xl font-semibold text-white group-hover:text-green-200">
                    {entry.title}
                  </h4>
                  <p className="mt-3 text-sm text-gray-300">
                    {entry.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

export default BlogPostPage;
