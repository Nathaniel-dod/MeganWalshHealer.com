import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS, formatPostDate } from '@/data/blog-posts';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';

const BASE = import.meta.env.BASE_URL;

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog | Spiritual in the Physical — Megan Walsh';
  }, []);

  return (
    <div className="grain relative flex min-h-[100dvh] flex-col overflow-x-clip bg-background font-sans text-foreground">
      <SiteHeader activePath="blog" />

      <main className="flex-1 px-5 pb-24 pt-32">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 border-l-2 border-accent pl-3 text-xs font-bold uppercase tracking-[0.28em] text-primary">
            Journal &amp; Guides
          </p>
          <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-tight text-primary sm:text-6xl">
            Blog
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Practical notes on Reiki, bodywork, spiritual readings and preparing for your sessions with Megan Walsh in Toledo, Ohio and online.
          </p>

          <div className="mt-14 border-t-2 border-primary">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="border-b border-border py-10"
                data-testid={`card-blog-${post.slug}`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  <span>{post.category}</span>
                  <span aria-hidden="true" className="text-border">
                    &bull;
                  </span>
                  <time dateTime={post.date} className="text-muted-foreground">
                    {formatPostDate(post.date)}
                  </time>
                  <span aria-hidden="true" className="text-border">
                    &bull;
                  </span>
                  <span className="text-muted-foreground">{post.readingTime}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-primary sm:text-3xl">
                  <a
                    href={`${BASE}blog/${post.slug}/`}
                    className="transition hover:text-accent"
                    data-testid={`link-blog-${post.slug}`}
                  >
                    {post.title}
                  </a>
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                  {post.metaDescription}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-sm font-medium text-primary">By {post.author}</span>
                  <a
                    href={`${BASE}blog/${post.slug}/`}
                    className="group inline-flex items-center gap-2 rounded-md border-2 border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                  >
                    Read article
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-16 rounded-md bg-primary p-8 text-primary-foreground sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[hsl(36_70%_70%)]">
              Work with Megan
            </p>
            <h2 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">
              Curious about a session in Toledo or online?
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-primary-foreground/85">
              Reach out with any questions about Reiki, Wolfe Non Surgical bodywork, CellSonic sessions, Perfect Day consults or spiritual readings.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`${BASE}#contact`}
                className="inline-flex items-center gap-2 rounded-md bg-background px-6 py-3 text-sm font-semibold text-primary transition hover:opacity-90"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`${BASE}#services`}
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
              >
                Explore services
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
