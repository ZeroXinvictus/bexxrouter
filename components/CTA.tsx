"use client";

import { useEffect } from "react";
import AOS from "aos";
import { Button } from "./ui/Button";
import { Terminal, ArrowRight } from "lucide-react";

export function CTA() {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return (
    <section id="docs" className="py-16 md:py-24 bg-background" aria-label="Get started">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="bg-foreground rounded-2xl p-8 md:p-12 shadow-3d flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-tight mb-3">
              Start routing in two commands
            </h2>
            <p className="text-white/70 leading-relaxed mb-6">
              Install BexxRouter, add your providers, and point your CLI at the
              OpenAI-compatible endpoint. Your subscription quota is yours again.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-lg p-4 font-mono text-sm text-white/90">
              <p>
                <span className="text-primary-light">$</span> npm install -g bexxrouter
              </p>
              <p className="mt-1.5">
                <span className="text-primary-light">$</span> bexxrouter
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <Button variant="primary" size="lg" className="w-full md:w-auto">
              <Terminal className="mr-2 h-4 w-4" aria-hidden="true" />
              Download the CLI
            </Button>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base font-medium rounded-lg text-white border border-white/20 hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 cursor-pointer"
            >
              Read the Changelog
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
