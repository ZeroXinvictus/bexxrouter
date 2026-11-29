import Link from "next/link";
import { GitBranch } from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "API", href: "#api" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "CLI", href: "#api" },
      { label: "Changelog", href: "https://github.com/bexxrouter/bexxrouter" },
      { label: "Status", href: "#docs" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12" aria-label="Site footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 mb-10">
          <div className="sm:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-md bg-primary text-white flex items-center justify-center">
                <GitBranch className="h-4 w-4" aria-hidden="true" />
              </div>
              <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                BexxRouter
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              A self-hosted LLM gateway for teams who refuse to stop coding
              when a provider returns a 429.
            </p>
          </div>

          {footerLinks.map((group, i) => (
            <div key={i} className="sm:col-span-3">
              <h3 className="text-sm font-semibold text-foreground mb-4">{group.title}</h3>
              <ul className="space-y-2.5">
                {group.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="sm:col-span-2">
            <h3 className="text-sm font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="#docs" className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="#docs" className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">&copy; 2026 BexxRouter, Inc. All rights reserved.</p>
          <p className="text-xs text-muted">MIT Licensed &middot; OpenAI-protocol compatible</p>
        </div>
      </div>
    </footer>
  );
}
