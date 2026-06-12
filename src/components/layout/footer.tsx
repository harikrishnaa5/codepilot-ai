"use client";

import { ArrowUp, Github, Linkedin, Sparkles, Twitter } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { CTA_SECTION, FOOTER_LINKS, SITE_CONFIG, SOCIAL_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

const footerGroups = [
  { title: "Product", links: FOOTER_LINKS.product },
  { title: "Company", links: FOOTER_LINKS.company },
  { title: "Resources", links: FOOTER_LINKS.resources },
  { title: "Legal", links: FOOTER_LINKS.legal },
] as const;

const socialIconMap = {
  twitter: Twitter,
  github: Github,
  linkedin: Linkedin,
} as const;

export function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!email.trim()) return;

      setIsSubmitting(true);
      window.setTimeout(() => {
        setIsSubmitting(false);
        setSubscribed(true);
        setEmail("");
      }, 800);
    },
    [email],
  );

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <footer className="border-t border-border/50 bg-muted/20" aria-label="Site footer">
      <Container className="py-12 sm:py-16">
        <h2 className="sr-only">Footer</h2>
        <div className="grid gap-10 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold transition-opacity hover:opacity-80"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIconMap[social.icon as keyof typeof socialIconMap];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${social.label}`}
                    className="flex size-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-all hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                  >
                    {Icon && <Icon className="size-4" />}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold">{group.title}</p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-border/40 bg-card/50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="sm:max-w-md">
            <p className="text-sm font-semibold">Stay in the loop</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Get product updates and engineering tips delivered to your inbox.
            </p>
          </div>

          {subscribed ? (
            <p className="mt-4 text-sm font-medium text-emerald-600 dark:text-emerald-400 sm:mt-0">
              Thanks for subscribing!
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex flex-col gap-2 sm:mt-0 sm:flex-row sm:items-center"
              aria-label="Newsletter subscription"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button
                type="submit"
                variant="gradient"
                size="sm"
                disabled={isSubmitting}
                className={cn("shrink-0", isSubmitting && "opacity-70")}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? "Subscribing…" : "Subscribe"}
              </Button>
            </form>
          )}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {year} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <Link
              href={`#${CTA_SECTION.id}`}
              className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              {CTA_SECTION.primaryCta.label}
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Back to top"
            >
              Back to top
              <ArrowUp className="size-3.5" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
