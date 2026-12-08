import { getPostBySlug, getPostSlugs } from '@/lib/blog';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.md$/, ''),
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);

  if (!post) {
    notFound();
  }

  return (
    <article className="academic-container py-12 sm:py-16">
      <Link href="/blog" className="academic-link text-sm">
        ← Back to blog
      </Link>

      <header className="mt-6 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
          <time dateTime={post.date}>{post.date}</time>
          <span>·</span>
          <span>{post.readTime}</span>
          <span>·</span>
          <span>{post.category}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-normal leading-tight tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>
        {post.excerpt ? (
          <p className="mt-3 text-base italic leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        ) : null}
      </header>

      <div
        className="prose mt-8 max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:text-foreground prose-p:text-foreground/90 prose-p:leading-relaxed prose-strong:text-foreground prose-a:text-primary prose-a:underline prose-a:decoration-primary/40 prose-a:underline-offset-4 hover:prose-a:decoration-primary prose-li:text-foreground/90 prose-blockquote:border-border prose-blockquote:text-muted-foreground prose-code:rounded prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:text-foreground prose-code:before:content-none prose-code:after:content-none prose-hr:border-border"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
