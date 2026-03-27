
"use client";

import { AnalyzeUploadedResumeOutput } from "@/ai/flows/analyze-uploaded-resume";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  Bot, 
  Download, 
  RefreshCcw,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalysisReportProps {
  data: AnalyzeUploadedResumeOutput;
  onReset: () => void;
}

export function AnalysisReport({ data, onReset }: AnalysisReportProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 no-print">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          AI Analysis Complete
        </h2>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={onReset} className="rounded-xl">
            <RefreshCcw className="h-4 w-4 mr-2" />
            New Analysis
          </Button>
          <Button onClick={handlePrint} className="rounded-xl shadow-lg shadow-primary/20">
            <Download className="h-4 w-4 mr-2" />
            Download PDF Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Score */}
        <Card className="md:col-span-1 border-none shadow-lg">
          <CardHeader className="text-center">
            <CardTitle>Overall Score</CardTitle>
            <CardDescription>Based on AI evaluation</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="relative h-40 w-40 flex items-center justify-center">
              <svg className="h-full w-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-slate-100"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="12"
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * data.resumeScore) / 100}
                  className={cn(
                    "transition-all duration-1000",
                    data.resumeScore >= 80 ? "text-green-500" : data.resumeScore >= 60 ? "text-amber-500" : "text-red-500"
                  )}
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-4xl font-extrabold">{data.resumeScore}</span>
                <span className="text-muted-foreground block text-sm">/ 100</span>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Badge className={cn(
                "px-4 py-1 rounded-full",
                data.resumeScore >= 80 ? "bg-green-100 text-green-700" : data.resumeScore >= 60 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
              )}>
                {data.resumeScore >= 80 ? "Excellent Profile" : data.resumeScore >= 60 ? "Needs Improvement" : "Critical Optimization Required"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Missing Skills */}
        <Card className="md:col-span-2 border-none shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Missing Key Skills
            </CardTitle>
            <CardDescription>Skills commonly expected in your industry that weren&apos;t found.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {data.missingSkills.map((skill, i) => (
                <Badge key={i} variant="secondary" className="px-3 py-1.5 text-sm rounded-lg border-amber-200 bg-amber-50 text-amber-800">
                  + {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Suggestions */}
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              Improvement Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {data.improvementSuggestions.map((suggestion, i) => (
                <li key={i} className="flex gap-3">
                  <div className="mt-1 flex-shrink-0 bg-primary/10 p-1 rounded-full">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm leading-relaxed">{suggestion}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* ATS Tips */}
        <Card className="border-none shadow-lg bg-slate-900 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              ATS Compatibility Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {data.atsCompatibilityTips.map((tip, i) => (
                <li key={i} className="flex gap-3">
                  <div className="mt-1 flex-shrink-0 bg-white/20 p-1 rounded-full">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                  </div>
                  <span className="text-sm text-slate-300 leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Printer specific content */}
      <div className="hidden print:block border-t pt-8 mt-8 text-center text-xs text-muted-foreground">
        Generated by ResuAI - Your Career Optimization Partner
      </div>
    </div>
  );
}
