
import { getSession } from "@/lib/auth-mock";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Plus, History, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";

export default async function DashboardHome() {
  const session = await getSession();

  // Mock data for history
  const recentAnalyses = [
    { id: 1, name: "Software_Engineer_CV.pdf", score: 82, date: "2 days ago", type: "Full Analysis" },
    { id: 2, name: "Product_Manager_Resume.docx", score: 65, date: "5 days ago", type: "Job Match" },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {session?.name}!</h1>
          <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your job applications.</p>
        </div>
        <Link href="/dashboard/analyze">
          <Button className="rounded-xl px-6 font-bold shadow-lg shadow-primary/20">
            <Plus className="h-5 w-5 mr-2" />
            New Analysis
          </Button>
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Analyses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground pt-1">+2 from last week</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Resume Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78/100</div>
            <p className="text-xs text-green-500 pt-1 flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Improving
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Job Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground pt-1">Across 3 different roles</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent History</CardTitle>
              <CardDescription>View your past resume evaluations.</CardDescription>
            </div>
            <Button variant="ghost" size="sm">View all</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAnalyses.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 rounded-xl border bg-white hover:border-primary transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-100 p-2.5 rounded-lg group-hover:bg-primary/10 transition-colors">
                      <FileText className="h-6 w-6 text-slate-500 group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">{item.date} • {item.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={cn(
                        "font-bold",
                        item.score >= 80 ? "text-green-600" : item.score >= 60 ? "text-amber-600" : "text-red-600"
                      )}>
                        {item.score}%
                      </div>
                      <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Score</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-primary text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Pro Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-white/10 rounded-xl">
              <h5 className="font-bold text-sm mb-1">Focus on Action Verbs</h5>
              <p className="text-xs opacity-90">Recruiters look for strong action verbs like "Developed", "Led", or "Initiated".</p>
            </div>
            <div className="p-4 bg-white/10 rounded-xl">
              <h5 className="font-bold text-sm mb-1">Quantify Results</h5>
              <p className="text-xs opacity-90">Instead of "Increased sales", use "Increased sales by 25% over 6 months".</p>
            </div>
            <Button variant="secondary" className="w-full bg-white text-primary hover:bg-slate-100 font-bold">
              Upgrade to Pro for more tips
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
