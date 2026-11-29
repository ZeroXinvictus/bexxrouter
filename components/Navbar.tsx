"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Command, GitBranch } from "lucide-react";
import { Button } from "./ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "bg-card border-b border-border shadow-glass"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary text-white flex items-center justify-center shadow-sm">
            <GitBranch className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-foreground">
            BexxRouter
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          <Link
            href="#features"
            className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            Features
          </Link>
          <Link
            href="#pricing"
            className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            Pricing
          </Link>
          <Link
            href="#api"
            className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            API
          </Link>
          <Link
            href="#docs"
            className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            Docs
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm">
            <Command className="h-4 w-4 mr-1" aria-hidden="true" />
            Sign In
          </Button>
          <Button variant="primary" size="sm">
            Download CLI
          </Button>
        </div>

        <button
          className="md:hidden text-foreground p-2 hover:bg-card-muted rounded-md cursor-pointer"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-t border-border shadow-glass">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href="#features"
              className="text-sm text-foreground py-2 px-3 hover:bg-card-muted rounded-md"
              onClick={() => setOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="text-sm text-foreground py-2 px-3 hover:bg-card-muted rounded-md"
              onClick={() => setOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="#api"
              className="text-sm text-foreground py-2 px-3 hover:bg-card-muted rounded-md"
              onClick={() => setOpen(false)}
            >
              API
            </Link>
            <Link
              href="#docs"
              className="text-sm text-foreground py-2 px-3 hover:bg-card-muted rounded-md"
              onClick={() => setOpen(false)}
            >
              Docs
            </Link>
            <div className="flex gap-2 mt-2">
              <Button variant="outline" size="sm" className="flex-1">
                Sign In
              </Button>
              <Button variant="primary" size="sm" className="flex-1">
                Download CLI
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
