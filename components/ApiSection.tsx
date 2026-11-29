"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import { Tilt } from "./ui/Tilt";
import {
  Code,
  Check,
  Clock,
  Activity,
  Copy,
} from "lucide-react";

const routingTiers = [
  {
    tier: "Tier 1",
    label: "Subscription",
    color: "text-success bg-success-muted border-success/30",
    items: ["Claude Code", "OpenAI Codex", "Gemini CLI", "GitHub Copilot"],
    desc: "Maximize value from paid subscriptions before they reset.",
  },
  {
    tier: "Tier 2",
    label: "Cheap",
    color: "text-warning bg-warning-muted border-warning/30",
    items: ["GLM-4.7 ($0.60/M)", "MiniMax M2.1 ($0.20/M)", "Kimi K2 ($9/mo flat)"],
    desc: "Ultra-cheap backup for the 90% of tasks that don't need frontier models.",
  },
  {
    tier: "Tier 3",
    label: "Free",
    color: "text-info bg-info-muted border-info/30",
    items: ["iFlow (8 models)", "Qwen (3 models)", "Kiro (Claude FREE)"],
    desc: "Zero-cost emergency fallback for unlimited coding when all else fails.",
  },
];

export function ApiSection() {
  const [copied, setCopied] = useState(false);
  const codeSnippet = "curl http://localhost:20128/v1/chat/completions \\\n  -H \"Authorization: Bearer $BEXX_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"model\": \"auto\",\n    \"messages\": [{\"role\":\"user\",\"content\":\"Hello\"}]\n  }'";

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="api" className="py-16 md:py-24 bg-background" aria-label="API and routing">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12" data-aos="fade-up">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-4">
            One OpenAI-compatible endpoint. 60+ backends.
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Drop in BexxRouter anywhere an OpenAI base URL is accepted. Switch models,
            providers, and routing strategies without touching your application code.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7" data-aos="fade-up">
            <div className="bg-foreground rounded-xl border border-foreground/20 overflow-hidden shadow-3d">
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Code className="h-4 w-4 text-primary-light" aria-hidden="true" />
                  <span className="text-xs font-medium text-white/80">Terminal</span>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
                  aria-label="Copy code"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="p-5 text-xs md:text-sm text-white/90 font-mono overflow-x-auto leading-relaxed">
                {codeSnippet}
              </pre>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 bg-card border border-border rounded-lg p-4">
                <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Zero-downtime failover</p>
                  <p className="text-xs text-muted leading-relaxed">BexxRouter switches tiers automatically when a provider returns 429.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-card border border-border rounded-lg p-4">
                <Activity className="h-5 w-5 text-warning mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Real-time quota</p>
                  <p className="text-xs text-muted leading-relaxed">Live token tracking with reset countdowns, per provider.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="100">
            <div className="space-y-4">
              {routingTiers.map((t, i) => (
                <div key={i} className={`rounded-xl border p-5 ${t.color} bg-card`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-muted uppercase tracking-wide">{t.tier}</span>
                    <span className="text-sm font-semibold text-foreground">{t.label}</span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed mb-3">{t.desc}</p>
                  <ul className="space-y-1.5">
                    {t.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-xs text-foreground">
                        <Check className="h-3.5 w-3.5 text-success shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
