import { UploadForm } from "./upload-form";
import { Sparkles } from "lucide-react";

export default function UploadPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12 fade-in">
        <Sparkles className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">AI Alt-Text Assistant</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Upload a portfolio picture, and our AI will generate concise, descriptive alt-text to improve accessibility and SEO.
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-card p-8 rounded-lg shadow-sm fade-in" style={{ animationDelay: '200ms', opacity: 0 }}>
        <UploadForm />
      </div>
    </div>
  );
}
