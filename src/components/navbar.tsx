
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileSearch, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight text-primary">
          <div className="bg-primary p-1.5 rounded-lg">
            <FileSearch className="h-6 w-6 text-primary-foreground" />
          </div>
          <span>Resu<span className="text-accent">AI</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="/#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <div className="flex items-center gap-3 ml-4">
            <Link href="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "md:hidden fixed inset-x-0 bg-background border-b transition-all duration-300 ease-in-out",
        isOpen ? "top-16 opacity-100" : "-top-full opacity-0"
      )}>
        <div className="flex flex-col p-6 gap-4">
          <Link href="/#features" onClick={() => setIsOpen(false)} className="py-2 text-lg font-medium">Features</Link>
          <Link href="/#pricing" onClick={() => setIsOpen(false)} className="py-2 text-lg font-medium">Pricing</Link>
          <hr />
          <Link href="/login" onClick={() => setIsOpen(false)} className="w-full">
            <Button variant="outline" className="w-full">Log in</Button>
          </Link>
          <Link href="/signup" onClick={() => setIsOpen(false)} className="w-full">
            <Button className="w-full">Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
