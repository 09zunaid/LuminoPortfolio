import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">From the Blog</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Stories, tips, and behind-the-scenes insights from my photography journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, index) => (
          <Card key={post.slug} className="flex flex-col fade-in" style={{ animationDelay: `${index * 150}ms`, opacity: 0 }}>
            <CardHeader>
              <div className="relative aspect-video w-full mb-4">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  className="rounded-lg object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  data-ai-hint={post.image.hint}
                />
              </div>
              <CardTitle className="text-xl md:text-2xl">{post.title}</CardTitle>
              <p className="text-sm text-muted-foreground pt-2">
                {post.date} &bull; by {post.author}
              </p>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{post.excerpt}</p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="secondary" className="w-full">
                <Link href={`/blog/${post.slug}`}>
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
