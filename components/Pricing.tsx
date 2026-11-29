"use client";

import { useEffect } from "react";
import AOS from "aos";
import { Check, X } from "lucide-react";
import { Button } from "./ui/Button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Local",
    price: "$0",
    period: "forever",
    desc: "Self-host BexxRouter on your own machine. Bring your own provider API keys.",
    features: [
      "Unlimited routing",
      "RTK Token Saver",
      "Up to 5 provider accounts",
      "Local dashboard",
      "Community support",
    ],
    excluded: ["Cloud sync", "Proxy pools", "Priority routing"],
    cta: "Download Binary",
    variant: "outline" as const,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    desc: "For teams that need multi-account rotation, cloud tunnels, and 24/7 routing.",
    features: [
      "Everything in Local",
      "Up to 50 provider accounts",
      "Cloud Sync & Vercel Relay",
      "Proxy pool rotation",
      "MITM Bridge for IDEs",
      "Priority support",
    ],
    excluded: ["SAML / SSO", "Audit logs"],
    cta: "Start 14-day trial",
    variant: "primary" as const,
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "annual",
    desc: "Air-gapped deployments, SAML SSO, and custom routing policies for large orgs.",
    features: [
      "Everything in Pro",
      "SAML / SSO & SCIM",
      "Audit log exports",
      "Dedicated support",
      "Custom SLA",
    ],
    excluded: [],
    cta: "Contact Sales",
    variant: "outline" as const,
  },
];

export function Pricing() {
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
    <section id="pricing" className="py-16 md:py-24 bg-card" aria-label="Pricing plans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14" data-aos="fade-up">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-4">
            Pick a plan that matches your workflow
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            No per-request billing. No surprise overages. One router, every provider.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={cn(
                "bg-background border rounded-xl p-7 flex flex-col",
                plan.highlighted
                  ? "lg:col-span-6 bg-card border-primary/30 shadow-3d"
                  : "lg:col-span-3 border-border shadow-glass"
              )}
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              {plan.highlighted && (
                <span className="inline-flex items-center rounded-md bg-primary text-white text-[10px] font-semibold uppercase tracking-wide px-2.5 py-1 mb-4 self-start">
                  Most Popular
                </span>
              )}

              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{plan.name}</h3>
              <p className="text-sm text-muted leading-relaxed mb-6 min-h-[3.5rem]">{plan.desc}</p>

              <div className="mb-7">
                <span className="font-display text-4xl font-semibold text-foreground">{plan.price}</span>
                {plan.period !== "forever" && (
                  <span className="text-sm text-muted ml-1.5">/ {plan.period}</span>
                )}
              </div>

              <ul className="space-y-2.5 mb-7 flex-1">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                    {f}
                  </li>
                ))}
                {plan.excluded.map((f, j) => (
                  <li key={`ex-${j}`} className="flex items-start gap-2.5 text-sm text-muted/70">
                    <X className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button variant={plan.variant} className="w-full">
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
