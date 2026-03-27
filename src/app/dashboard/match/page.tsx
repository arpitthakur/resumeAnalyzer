
"use client";

import { useState } from "react";
import { matchResumeToJobRole, MatchResumeToJobRoleOutput } from "@/ai/flows/match-resume-to-job-role";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, Loader2, Sparkles, AlertCircle, CheckCircle2, Bot, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function MatchPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [isMatching, setIsMatching] = useState(false);
  const [result, setResult] = useState<MatchResumeToJobRoleOutput | null>(null);
  const { toast } = useToast();

  const handleMatch = async () => {
    if (!jobDescription || !resumeText) {
      toast({
        title: "Missing information",
        description: "Please provide both your resume text and the job description.",
        variant: "destructive"
      });
      return;
    }

    setIsMatching(true);
    try {
      const matchResult = await matchResumeToJobRole({
        resumeText,
        jobDescription
      });
      setResult(matchResult);
      toast({
        title: "Matching complete",
        description: "Our AI has calculated your compatibility for this role."
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Matching failed",
        description: "An error occurred during the matching process.",
        variant: "destructive"
      });
    } finally {
      setIsMatching(false);
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Job Matcher</h1>
        <p className="text-muted-foreground">See how well your resume matches a specific job role and find gaps.</p>
      </header>

      {!result ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-none shadow-sm h-fit">
            <CardHeader>
              <CardTitle>Your Resume Text</CardTitle>
              <CardDescription>Paste the text content of your resume here.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Experience: Senior Software Engineer..."
                className="min-h-[300px] rounded-xl resize-none"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              />
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm h-fit">
            <CardHeader>
              <CardTitle>Job Description</CardTitle>
              <CardDescription>Paste the job posting text you want to match against.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea 
                placeholder="Job Title: Frontend Developer. Requirements: React, TypeScript, Tailwind..."
                className="min-h-[300px] rounded-xl resize-none"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
              <Button 
                className="w-full py-7 text-lg font-bold rounded-xl shadow-lg shadow-primary/20"
                onClick={handleMatch}
                disabled={isMatching}
              >
                {isMatching ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Calculating Match...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Check Compatibility
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => setResult(null)} className="rounded-xl">
              Back to Editor
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-1 border-none shadow-lg bg-primary text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Search className="h-32 w-32" />
              </div>
              <CardHeader>
                <CardTitle className="text-white/80 uppercase text-xs tracking-widest font-bold">Match Compatibility</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center py-8">
                <div className="text-7xl font-black mb-2">{result.matchPercentage}%</div>
                <Badge variant="secondary" className="bg-white/20 text-white border-none px-4 py-1">
                  {result.matchPercentage >= 80 ? "Great Match!" : result.matchPercentage >= 60 ? "Good Potential" : "Low Alignment"}
                </Badge>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  Analysis Explanation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 leading-relaxed italic">
                  &quot;{result.explanation}&quot;
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" />
                Recommended Skills to Add
              </CardTitle>
              <CardDescription>Include these keywords to increase your match percentage.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {result.missingSkills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 bg-slate-50 border px-4 py-3 rounded-xl">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="font-medium text-sm">{skill}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12 bg-primary/5 p-6 rounded-2xl border border-primary/10 flex flex-col md:flex-row items-center gap-6">
                <div className="flex-grow">
                  <h4 className="font-bold text-lg mb-1">Boost Your Score Instantly</h4>
                  <p className="text-sm text-muted-foreground">Our AI can help you rewrite sections of your resume to better highlight these missing skills.</p>
                </div>
                <Button className="rounded-xl px-8 shadow-md">
                  Upgrade to Pro Rewriter <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
