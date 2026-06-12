import { Quote } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TestimonialCardProps } from "@/types";

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <Card
      hover
      className={cn("flex h-full flex-col transition-all duration-300", className)}
    >
      <CardContent className="flex flex-1 flex-col p-6">
        <Quote
          className="size-8 text-primary/30"
          aria-hidden="true"
        />

        <blockquote className="mt-4 flex-1 text-sm leading-relaxed sm:text-base">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        <footer className="mt-6 flex items-center gap-3 border-t border-border/40 pt-4">
          <Avatar
            initials={testimonial.avatar.initials}
            gradient={testimonial.avatar.color}
            label={`${testimonial.author}, ${testimonial.role} at ${testimonial.company}`}
          />
          <div className="min-w-0">
            <cite className="not-italic">
              <p className="text-sm font-semibold">{testimonial.author}</p>
              <p className="text-xs text-muted-foreground">
                {testimonial.role} at{" "}
                <span className="font-medium text-foreground/80">
                  {testimonial.company}
                </span>
              </p>
            </cite>
          </div>
        </footer>
      </CardContent>
    </Card>
  );
}
