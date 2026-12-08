import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';

export function BlogList({ posts }: { posts: BlogPost[] }) {
  return (
    <ul className="divide-y divide-border">
      {posts.map((post) => (
        <li key={post.slug} className="py-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
            <time dateTime={post.date}>{post.date}</time>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>{post.category}</span>
          </div>

          <h2 className="mt-2 font-display text-xl font-normal leading-snug text-foreground">
            <Link href={`/blog/${post.slug}`} className="academic-link">
              {post.title}
            </Link>
          </h2>

          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </li>
      ))}
    </ul>
  );
}
