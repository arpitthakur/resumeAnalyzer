
import Link from "next/link";
import { FileSearch } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary mb-4">
              <FileSearch className="h-6 w-6" />
              <span>ResuAI</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              Helping job seekers land their dream roles with advanced AI analysis and resume optimization tools.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li><Link href="#" className="hover:text-primary">Resume Analyzer</Link></li>
              <li><Link href="#" className="hover:text-primary">Job Matcher</Link></li>
              <li><Link href="#" className="hover:text-primary">AI Rewriter</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li><Link href="#" className="hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ResuAI Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
