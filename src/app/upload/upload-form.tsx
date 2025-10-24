"use client";

import { useState } from "react";
import Image from "next/image";
import { generateAltText } from "@/ai/flows/generate-alt-text-for-uploaded-picture";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2, Copy, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [altText, setAltText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setAltText(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleGenerateAltText = async () => {
    if (!file || !previewUrl) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select an image file first.",
      });
      return;
    }

    setIsLoading(true);
    setAltText(null);

    try {
      const result = await generateAltText({ photoDataUri: previewUrl });
      setAltText(result.altText);
    } catch (error) {
      console.error("Error generating alt text:", error);
      toast({
        variant: "destructive",
        title: "Generation failed",
        description: "There was an error generating the alt-text. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (altText) {
      navigator.clipboard.writeText(altText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };


  return (
    <div className="space-y-6">
      <div>
        <Label htmlFor="picture">Upload an Image</Label>
        <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} className="mt-2" />
      </div>

      {previewUrl && (
        <Card>
          <CardHeader>
            <CardTitle>Image Preview</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
             <div className="relative w-full max-w-md aspect-video rounded-lg overflow-hidden border">
                <Image src={previewUrl} alt="Uploaded preview" fill className="object-contain" />
            </div>
            <Button onClick={handleGenerateAltText} disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Alt-Text
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {altText && (
         <Card>
          <CardHeader>
            <CardTitle>Generated Alt-Text</CardTitle>
            <CardDescription>Click the text or button to copy.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <p 
                className="bg-muted p-4 rounded-md text-sm italic cursor-pointer pr-12"
                onClick={handleCopy}
              >
                {altText}
              </p>
              <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground"
                  onClick={handleCopy}
              >
                  {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
                  <span className="sr-only">Copy to clipboard</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
