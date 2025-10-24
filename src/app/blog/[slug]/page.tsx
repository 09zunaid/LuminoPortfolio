import { notFound } from "next/navigation";
import Image from "next/image";
import { blogPosts } from "@/lib/data";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
      <header className="mb-8 text-center fade-in">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{post.title}</h1>
        <p className="text-muted-foreground">
          Posted on {post.date} by {post.author}
        </p>
      </header>

      <div className="relative aspect-video w-full mb-8 rounded-lg overflow-hidden shadow-lg fade-in" style={{ animationDelay: '200ms', opacity: 0 }}>
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          className="object-cover"
          priority
          data-ai-hint={post.image.hint}
        />
      </div>

      <div
        className="prose dark:prose-invert max-w-none text-lg leading-relaxed text-foreground/80 space-y-6 fade-in"
        style={{ animationDelay: '400ms', opacity: 0 }}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
