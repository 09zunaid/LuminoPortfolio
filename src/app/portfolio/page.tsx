import { imageCategories, portfolioImages } from "@/lib/data";
import { PortfolioGrid } from "./portfolio-grid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PortfolioPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Our Work</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          A collection of moments captured with passion. Browse through our diverse portfolio and find the style that speaks to you.
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full fade-in" style={{ animationDelay: '200ms', opacity: 0 }}>
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mx-auto max-w-2xl mb-8">
          <TabsTrigger value="all">All</TabsTrigger>
          {imageCategories.map(category => (
            <TabsTrigger key={category.id} value={category.id}>
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all">
          <PortfolioGrid images={portfolioImages.filter(img => img.category !== 'hero' && img.category !== 'about' && img.category !== 'blog')} />
        </TabsContent>

        {imageCategories.map(category => (
          <TabsContent key={category.id} value={category.id}>
            <PortfolioGrid images={portfolioImages.filter(img => img.category === category.id)} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
