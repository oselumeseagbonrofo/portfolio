import { getAllPosts } from '@/lib/blog';
import { BlogList } from './BlogList';

export default async function Blog() {
  const posts = await getAllPosts();

  return (
    <div className="academic-container py-12 sm:py-16">
      <header className="border-b border-border pb-8">
        <h1 className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
          Blog
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          Notes and essays on technology, reading, and society.
        </p>
      </header>

      <BlogList posts={posts} />
    </div>
  );
}
