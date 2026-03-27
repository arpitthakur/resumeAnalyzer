
"use client";

import { useState } from "react";
import { analyzeUploadedResume, AnalyzeUploadedResumeOutput } from "@/ai/flows/analyze-uploaded-resume";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Upload, FileText, Loader2, Sparkles, X } from "lucide-react";
import { AnalysisReport } from "@/components/analysis-report";
import { useToast } from "@/hooks/use-toast";

export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalyzeUploadedResumeOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      
      if (!validTypes.includes(selectedFile.type)) {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF or DOCX file.",
          variant: "destructive"
        });
        return;
      }

      if (selectedFile.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 5MB.",
          variant: "destructive"
        });
        return;
      }

      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    try {
      const reader = new FileReader();
      
      const dataUriPromise = new Promise<string>((resolve) => {
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });

      const dataUri = await dataUriPromise;
      const analysisResult = await analyzeUploadedResume({ resumeDataUri: dataUri });
      setResult(analysisResult);
      
      toast({
        title: "Analysis complete",
        description: "Your resume has been successfully analyzed by our AI."
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Analysis failed",
        description: "There was an error analyzing your resume. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (result) {
    return <AnalysisReport data={result} onReset={() => { setResult(null); setFile(null); }} />;
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">AI Resume Analyzer</h1>
        <p className="text-muted-foreground">Upload your resume to get instant feedback and optimization tips.</p>
      </header>

      <div className="max-w-2xl mx-auto py-12">
        <Card className="border-2 border-dashed border-slate-200 bg-white/50 shadow-none hover:border-primary transition-all overflow-hidden relative group">
          <CardHeader className="text-center pb-2">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Upload Your Resume</CardTitle>
            <CardDescription>Drag and drop your PDF or DOCX file here</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="relative">
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              <div className="flex flex-col items-center justify-center space-y-4">
                {file ? (
                  <div className="bg-slate-50 w-full p-4 rounded-xl border flex items-center justify-between animate-in zoom-in-95">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-primary" />
                      <div className="text-left">
                        <div className="font-semibold truncate max-w-[200px]">{file.name}</div>
                        <div className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</div>
                      </div>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="p-1 hover:bg-slate-200 rounded-full">
                      <X className="h-5 w-5 text-muted-foreground" />
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-10">
                    <Button variant="outline" className="rounded-xl px-8 pointer-events-none">
                      Browse Files
                    </Button>
                    <p className="mt-4 text-xs text-muted-foreground">Max file size: 5MB</p>
                  </div>
                )}
              </div>
            </div>

            <Button 
              className="w-full mt-8 py-7 text-lg font-bold rounded-xl shadow-lg shadow-primary/20 disabled:opacity-50"
              disabled={!file || isAnalyzing}
              onClick={handleUpload}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Analyzing Resume...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Analyze with AI
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-100 border flex gap-3">
            <div className="bg-white p-2 rounded-lg h-fit">
              <FileText className="h-5 w-5 text-slate-600" />
            </div>
            <div>
              <h4 className="font-bold text-sm">Supported Formats</h4>
              <p className="text-xs text-muted-foreground">PDF and Microsoft Word (.docx) files are supported.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-100 border flex gap-3">
            <div className="bg-white p-2 rounded-lg h-fit">
              <Sparkles className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-sm">Privacy Guaranteed</h4>
              <p className="text-xs text-muted-foreground">Your resume data is processed securely and never shared.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
