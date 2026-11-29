"use client";

import { useEffect } from "react";
import AOS from "aos";
import {
  Zap,
  Shield,
  GitBranch,
  Key,
  BarChart3,
  Globe,
  Package,
  Cloud,
  Lock,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "RTK Token Saver",
    desc: "Compresses tool_result payloads like git diff, grep, and ls before they reach the LLM. Lossless, safe, and cuts input tokens by 20–40% per request.",
  },
  {
    icon: Shield,
    title: "Auto-Fallback Routing",
    desc: "When Tier 1 subscription quota runs out, BexxRouter fails over to cheap providers, then to free unlimited ones. Sessions keep running with no interruption.",
  },
  {
    icon: GitBranch,
    title: "Smart Combos",
    desc: "Chain multiple providers into one virtual provider with sticky round-robin. Built for heavy agent workloads that outlast a single quota source.",
  },
  {
    icon: Key,
    title: "Multi-Account Rotation",
    desc: "Register up to 10 accounts per provider. BexxRouter rotates between them and refreshes OAuth tokens before they expire.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Quota Tracking",
    desc: "Live token tracking, reset countdown, and per-provider cost estimation. You always know how much of your subscription is left.",
  },
];

const secondaryFeatures = [
  {
    icon: Globe,
    title: "OpenAI-Compatible API",
    desc: "One endpoint for chat, embeddings, TTS, STT, image, video, and web search. Point any client at it and switch models without code changes.",
  },
  {
    icon: Cloud,
    title: "Cloud Sync & Tunnel",
    desc: "Push your router config to Cloudflare edge tunnels. Reach BexxRouter from 300+ global locations over a stable outbound connection.",
  },
  {
    icon: Package,
    title: "Proxy Pools",
    desc: "Rotate outbound IPs via Vercel relay or proxy lists for region-restricted providers. No more IP bans for heavy automated workloads.",
  },
  {
    icon: Lock,
    title: "MITM Bridge",
    desc: "Intercept Antigravity, GitHub Copilot, and Kiro IDE traffic to route IDE subscription requests through BexxRouter backends.",
  },
];

export function Features() {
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
    <section id="features" className="py-16 md:py-24 bg-card" aria-label="Core features">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12" data-aos="fade-up">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-4">
            Built to keep you coding through every rate limit
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Every routing decision, token refresh, and failover is automatic. Set your
            providers once and BexxRouter handles the rest in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8 mb-10" data-aos="fade-up">
          {features.map((f, i) => {
            const isWide = i < 2;
            return (
              <div
                key={i}
                className={`group bg-background border border-border rounded-xl p-6 shadow-glass hover:shadow-glass-hover transition-shadow duration-200 flex flex-col ${
                  isWide ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <f.icon className="h-6 w-6 text-primary-dark mb-4" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="border-t border-border pt-10" data-aos="fade-up">
          <h3 className="text-sm font-medium text-muted uppercase tracking-wide mb-6">
            Also included in every plan
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {secondaryFeatures.map((f, i) => (
              <div key={i} className="flex gap-4">
                <f.icon className="h-5 w-5 text-primary-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">{f.title}</p>
                  <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
