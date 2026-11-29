"use client";

import { useEffect, useRef } from "react";
import AOS from "aos";
import { Tilt } from "./ui/Tilt";
import { Button } from "./ui/Button";
import {
  ArrowRight,
  Zap,
  Check,
  Cpu,
  BarChart3,
  Terminal,
} from "lucide-react";

const terminalCommands = [
  { cmd: "$ curl -s localhost:20128/v1/chat/completions", out: "OK - routed to gemini/pro (412ms)" },
  { cmd: "$ curl -s localhost:20128/v1/models", out: "142 models across 3 tiers available" },
  { cmd: "$ bexx --route auto --context 8k", out: "RTK: -38% tokens, Caveman: ON" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      AOS.init({
        duration: 600,
        easing: "ease-out-cubic",
        once: true,
        offset: 60,
        disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    }
  }, [ref]);

  return (
    <section
      ref={ref}
      className="relative pt-32 pb-16 md:pt-44 md:pb-24 bg-background overflow-hidden"
      aria-label="Product introduction"
    >
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-primary-muted/40 to-transparent" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative">
        <div className="lg:col-span-7" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary-muted px-3 py-1 text-xs font-medium text-primary-dark mb-6">
            <Zap className="h-3 w-3" aria-hidden="true" />
            3-Tier Auto-Fallback · RTK Token Saver
          </span>

          <h1 className="font-display text-4xl md:text-6xl font-semibold text-foreground leading-[1.05] tracking-tight mb-6">
            Route to 60+ AI providers.<br />
            <span className="text-primary">Never hit a limit again.</span>
          </h1>

          <p className="text-lg text-muted max-w-2xl mb-8 leading-relaxed">
            BexxRouter is a smart LLM gateway that connects your coding tools — Claude Code, Codex,
            Cursor, OpenCode — to 60+ providers with automatic subscription-to-cheap-to-free
            failover, multi-account round-robin, and 40% input token compression.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8" data-aos="fade-up" data-aos-delay="100">
            <Button variant="primary" size="lg">
              Install the CLI
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
            <a
              href="#api"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base font-medium rounded-lg text-foreground hover:bg-card-muted transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 cursor-pointer"
            >
              <Terminal className="h-4 w-4" aria-hidden="true" />
              Read the Docs
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted" data-aos="fade-up" data-aos-delay="200">
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-success" aria-hidden="true" />
              OpenAI-compatible
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-success" aria-hidden="true" />
              9 service kinds
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-success" aria-hidden="true" />
              Self-hosted
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-success" aria-hidden="true" />
              3-tier failover
            </span>
          </div>
        </div>

        <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="150">
          <Tilt className="relative">
            <div className="bg-card rounded-xl border border-border shadow-3d overflow-hidden">
              <div className="border-b border-border px-4 py-3">
                <span className="text-xs text-muted font-mono">bexxrouter · localhost:20128</span>
              </div>

              <div className="p-5 space-y-4">
                <div className="space-y-2 font-mono text-xs">
                  {terminalCommands.map((c, i) => (
                    <div key={i}>
                      <p className="text-foreground">{c.cmd}</p>
                      <p className="text-success font-sans mt-1">{c.out}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between bg-primary-muted/50 border border-primary/20 rounded-lg px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-primary-dark" aria-hidden="true" />
                    <span className="text-xs font-medium text-foreground">RTK Active</span>
                  </div>
                  <span className="text-xs font-mono text-primary-dark font-semibold">-38% tokens</span>
                </div>

                <div className="bg-card-muted rounded-xl border border-border p-4 sm:p-5">
                  <p className="text-xs text-muted mb-4">
                    The three routing tiers, in failover order. Tier 1 is always preferred; Tier 3 is the last resort.
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                    <div className="bg-card rounded-lg border border-border p-3">
                      <p className="text-[10px] text-muted uppercase font-medium tracking-wide mb-1">Tier 1</p>
                      <p className="text-sm font-semibold text-success">Subscription</p>
                    </div>
                    <div className="bg-card rounded-lg border border-border p-3">
                      <p className="text-[10px] text-muted uppercase font-medium tracking-wide mb-1">Tier 2</p>
                      <p className="text-sm font-semibold text-warning">Cheap</p>
                    </div>
                    <div className="bg-card rounded-lg border border-border p-3">
                      <p className="text-[10px] text-muted uppercase font-medium tracking-wide mb-1">Tier 3</p>
                      <p className="text-sm font-semibold text-info">Free</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl border border-border shadow-glass px-4 py-3 hidden md:flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-foreground">Live Quota</p>
                  <p className="text-[10px] text-muted">Resets in 2h 14m</p>
                </div>
              </div>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
}
