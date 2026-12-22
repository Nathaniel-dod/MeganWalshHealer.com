import { Fragment, useEffect, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { formatPostDate, getBlogPost } from '@/data/blog-posts';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import NotFound from '@/pages/not-found';

const BASE = import.meta.env.BASE_URL;

function renderInline(text: string): ReactNode[] {
  const pattern = /(\[[^\]]+\]\(https?:\/\/[^)]+\)|\(\d{3}\)\s?\d{3}-\d{4})/g;
  const parts = text.split(pattern);
  return parts.map((part, index) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={index}
          href={linkMatch[2]}
          className="font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (/^\(\d{3}\)\s?\d{3}-\d{4}$/.test(part)) {
      const digits = part.replace(/\D/g, '');
      return (
        <a
          key={index}
          href={`tel:+1${digits}`}
          className="font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
        >
          {part}
        </a>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export default function BlogPostPage({ slug }: { slug: string }) {
  const post = getBlogPost(slug);

  useEffect(() => {
    if (post) {
      document.title = post.metaTitle;
    }
  }, [post]);

  if (!post) {
    return <NotFound />;
  }

  return (
    <div className="grain relative flex min-h-[100dvh] flex-col overflow-x-clip bg-background font-sans text-foreground">
      <SiteHeader activePath="blog" />

      <main className="flex-1 px-5 pb-24 pt-28 sm:pt-32">
        <article className="mx-auto max-w-3xl" data-testid={`article-blog-${post.slug}`}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <a
              href={`${BASE}blog/`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-primary"
              data-testid="link-back-to-blog"
            >
              <ArrowLeft className="h-4 w-4" />
              All blog articles
            </a>
          </nav>

          <header className="border-b-2 border-primary pb-8">
            <p className="mb-4 border-l-2 border-accent pl-3 text-xs font-bold uppercase tracking-[0.28em] text-primary">
              {post.category}
            </p>
            <h1 className="font-serif text-3xl font-bold leading-[1.08] tracking-tight text-primary sm:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <img
                  src={`${BASE}meghan-walsh.jpg`}
                  alt="Megan Walsh"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border border-border object-cover object-[50%_25%]"
                />
                <span className="font-semibold text-primary">{post.author}</span>
              </div>
              <span aria-hidden="true" className="text-border">
                &bull;
              </span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true" className="text-border">
                &bull;
              </span>
              <span>{post.readingTime}</span>
            </div>
          </header>

          <div className="mt-10 space-y-6 text-lg leading-relaxed text-foreground">
            {post.lead.map((paragraph, i) => (
              <p key={i} className={i === 0 ? 'text-xl font-medium leading-relaxed text-primary' : 'text-muted-foreground'}>
                {renderInline(paragraph)}
              </p>
            ))}

            {post.sections.map((section) => (
              <section key={section.heading} className="pt-6">
                <h2 className="border-t border-border pt-8 font-serif text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-muted-foreground">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{renderInline(paragraph)}</p>
                  ))}
                </div>
              </section>
            ))}

            {post.faqs && post.faqs.length > 0 && (
              <section className="pt-6" aria-labelledby="faq-heading">
                <h2
                  id="faq-heading"
                  className="border-t border-border pt-8 font-serif text-2xl font-bold tracking-tight text-primary sm:text-3xl"
                >
                  {post.faqHeading ?? 'Frequently asked questions'}
                </h2>
                <dl className="mt-6 space-y-5">
                  {post.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-md border border-border bg-card p-6"
                    >
                      <dt className="font-serif text-lg font-bold text-primary">
                        {faq.question}
                      </dt>
                      <dd className="mt-2 text-base leading-relaxed text-muted-foreground">
                        {renderInline(faq.answer)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>

          <aside className="mt-14 rounded-md bg-primary p-8 text-primary-foreground sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[hsl(36_70%_70%)]">
              Ready to book?
            </p>
            <h2 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">
              Book your first Reiki session with Megan
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-primary-foreground/85">
              Mobile in-home Reiki sessions across Toledo, Ohio and nearby communities, plus online consultations and readings.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`${BASE}#contact`}
                className="inline-flex items-center gap-2 rounded-md bg-background px-6 py-3 text-sm font-semibold text-primary transition hover:opacity-90"
                data-testid="button-blog-book"
              >
                Enquire online
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+17346209449"
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
              >
                <Phone className="h-4 w-4" />
                (734) 620-9449
              </a>
            </div>
          </aside>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
