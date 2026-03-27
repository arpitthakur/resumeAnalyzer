
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  Search, 
  BarChart3, 
  Zap, 
  ShieldCheck,
  Sparkles
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-image");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-white">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 text-center lg:text-left">
                <Badge variant="secondary" className="mb-4 px-4 py-1 text-sm font-semibold rounded-full bg-primary/10 text-primary border-none">
                  AI-Powered Resume Optimization
                </Badge>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                  Analyze Your Resume <br />
                  <span className="text-primary italic">with Next-Gen AI</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0">
                  Land 3x more interviews. Our AI scans your resume against job descriptions to score, improve, and optimize your professional profile in seconds.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link href="/signup">
                    <Button size="lg" className="px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-primary/25 transition-all">
                      Analyze My Resume Free
                    </Button>
                  </Link>
                  <Link href="/#features">
                    <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-xl">
                      See How it Works
                    </Button>
                  </Link>
                </div>
                <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                        <Image src={`https://picsum.photos/seed/${i + 10}/32/32`} width={32} height={32} alt="User" />
                      </div>
                    ))}
                  </div>
                  <span>Trusted by 10,000+ job seekers</span>
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  {heroImg ? (
                    <Image 
                      src={heroImg.imageUrl} 
                      alt={heroImg.description} 
                      width={1200} 
                      height={800}
                      className="object-cover"
                      priority
                      data-ai-hint={heroImg.imageHint}
                    />
                  ) : (
                    <div className="w-full aspect-[1200/800] bg-slate-100 flex items-center justify-center">
                      <BarChart3 className="h-12 w-12 text-slate-300" />
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Resume Score</div>
                        <div className="font-bold text-lg text-primary">85/100</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-accent p-4 rounded-2xl shadow-lg text-white font-medium flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  ATS Optimized!
                </div>
              </div>
            </div>
          </div>
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-0"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-0"></div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Career Tools</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything you need to beat the applicant tracking systems and stand out to recruiters.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Resume Score",
                  description: "Instant analysis of your resume with a comprehensive score and detailed feedback on content and formatting.",
                  icon: <BarChart3 className="h-6 w-6" />,
                  color: "bg-blue-500"
                },
                {
                  title: "Skill Gap Analysis",
                  description: "Discover what skills are missing from your resume based on industry standards and target roles.",
                  icon: <Search className="h-6 w-6" />,
                  color: "bg-purple-500"
                },
                {
                  title: "Job Matching",
                  description: "Compare your resume against specific job descriptions to see how well you match and how to bridge the gap.",
                  icon: <Zap className="h-6 w-6" />,
                  color: "bg-amber-500"
                }
              ].map((feature, idx) => (
                <Card key={idx} className="border-none shadow-md hover:shadow-xl transition-all duration-300 group">
                  <CardHeader>
                    <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                      {feature.icon}
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="text-base pt-2">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose the plan that fits your job search stage.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Plan */}
              <Card className="flex flex-col border-2 border-slate-100 shadow-sm relative overflow-hidden">
                <CardHeader className="text-center p-8">
                  <h3 className="font-bold text-2xl mb-2">Free</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-extrabold">$0</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <CardDescription className="pt-4">Basic analysis for casual job seekers.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow p-8 pt-0">
                  <ul className="space-y-4">
                    {[
                      "3 Resume analyses per month",
                      "Basic resume scoring",
                      "Standard ATS tips",
                      "Downloadable report (PDF)"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/signup" className="block mt-8">
                    <Button variant="outline" className="w-full py-6 rounded-xl">Get Started Free</Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Pro Plan */}
              <Card className="flex flex-col border-2 border-primary shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
                  Recommended
                </div>
                <CardHeader className="text-center p-8">
                  <h3 className="font-bold text-2xl mb-2">Pro</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-extrabold">$19</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <CardDescription className="pt-4">Comprehensive tools for active job search.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow p-8 pt-0">
                  <ul className="space-y-4">
                    {[
                      "Unlimited resume analyses",
                      "Deep skill gap analysis",
                      "Detailed job matching scores",
                      "AI-powered resume rewriter",
                      "Priority support"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/signup" className="block mt-8">
                    <Button className="w-full py-6 rounded-xl shadow-lg shadow-primary/30">Get Pro Access</Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4 text-center text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to land your dream job?</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
              Join thousands of job seekers who improved their resumes and got hired by top companies.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="px-10 py-7 text-xl font-bold rounded-2xl bg-white text-primary hover:bg-slate-100 transition-colors">
                Analyze My Resume Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
