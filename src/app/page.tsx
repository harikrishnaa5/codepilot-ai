import { Bot, Code2, Zap } from "lucide-react";
import { Animate, AnimateItem, AnimateStagger } from "@/components/common";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { HeroSection } from "@/components/sections";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: Bot,
    title: "AI Pair Programming",
    description:
      "Get intelligent code suggestions and completions tailored to your codebase and conventions.",
  },
  {
    icon: Code2,
    title: "Context-Aware Reviews",
    description:
      "Automated pull request reviews that understand your architecture, patterns, and team standards.",
  },
  {
    icon: Zap,
    title: "Ship 10x Faster",
    description:
      "Eliminate boilerplate, refactor with confidence, and focus on building what matters.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <Section id="features" variant="muted">
        <Container>
          <Animate className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to code smarter
            </h2>
            <p className="mt-4 text-muted-foreground">
              Powerful AI tools designed for modern development teams.
            </p>
          </Animate>

          <AnimateStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <AnimateItem key={feature.title}>
                <Card hover className="h-full">
                  <CardHeader>
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <feature.icon className="size-5" />
                    </span>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </AnimateItem>
            ))}
          </AnimateStagger>
        </Container>
      </Section>

      <Section id="pricing">
        <Container>
          <Animate className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-muted-foreground">
              Start free. Scale as your team grows.
            </p>
          </Animate>

          <Animate delay={0.1} className="mx-auto mt-12 max-w-md">
            <Card hover>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Pro</CardTitle>
                <CardDescription>For individuals and small teams</CardDescription>
                <p className="mt-4">
                  <span className="text-4xl font-bold">$19</span>
                  <span className="text-muted-foreground">/month</span>
                </p>
              </CardHeader>
              <CardContent className="text-center">
                <Button variant="gradient" className="w-full">
                  Get started
                </Button>
              </CardContent>
            </Card>
          </Animate>
        </Container>
      </Section>
    </>
  );
}
