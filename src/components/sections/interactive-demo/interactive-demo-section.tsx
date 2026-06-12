"use client";

import { Bot, Loader2, Sparkles, User } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { Animate, Container, Section, SectionHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import {
  DEMO_DEFAULT_PROMPT_ID,
  DEMO_PROMPTS,
  INTERACTIVE_DEMO_SECTION,
} from "@/constants/interactive-demo";
import { useTypewriter } from "@/hooks/use-typewriter";
import { defaultTransition } from "@/lib/animations";
import { sectionHeadingId } from "@/lib/section-utils";
import { cn } from "@/lib/utils";
import type { DemoPrompt } from "@/types";

export function InteractiveDemoSection() {
  const [selectedId, setSelectedId] = useState(DEMO_DEFAULT_PROMPT_ID);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const selectedPrompt = DEMO_PROMPTS.find((p) => p.id === selectedId) ?? DEMO_PROMPTS[0];

  const { displayedText, isTyping, reset } = useTypewriter({
    text: selectedPrompt.response,
    speed: 12,
    enabled: hasGenerated && !isGenerating,
  });

  const handleGenerate = useCallback(() => {
    setIsGenerating(true);
    setHasGenerated(false);
    reset();

    window.setTimeout(() => {
      setIsGenerating(false);
      setHasGenerated(true);
    }, 800);
  }, [reset]);

  const handlePromptChange = useCallback(
    (prompt: DemoPrompt) => {
      setSelectedId(prompt.id);
      setHasGenerated(false);
      setIsGenerating(false);
      reset();
    },
    [reset],
  );

  return (
    <Section id={INTERACTIVE_DEMO_SECTION.id} labelledBy={sectionHeadingId(INTERACTIVE_DEMO_SECTION.id)}>
      <Container>
        <SectionHeader
          headingId={sectionHeadingId(INTERACTIVE_DEMO_SECTION.id)}
          title={INTERACTIVE_DEMO_SECTION.title}
          description={INTERACTIVE_DEMO_SECTION.description}
        />

        <Animate delay={0.1} className="mx-auto mt-12 max-w-3xl">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg shadow-primary/5">
            <DemoHeader />
            <div className="space-y-4 p-4 sm:p-6">
              <PromptSelector
                prompts={DEMO_PROMPTS}
                selectedId={selectedId}
                onSelect={handlePromptChange}
              />

              <UserPrompt prompt={selectedPrompt.prompt} />

              <GenerateButton
                isGenerating={isGenerating}
                onGenerate={handleGenerate}
              />

              <ResponsePanel
                displayedText={displayedText}
                isGenerating={isGenerating}
                isTyping={isTyping}
                hasGenerated={hasGenerated}
              />
            </div>
          </div>
        </Animate>
      </Container>
    </Section>
  );
}

function DemoHeader() {
  return (
    <div className="flex items-center gap-3 border-b border-border/60 bg-muted/30 px-4 py-3 sm:px-6">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Bot className="size-4" />
      </span>
      <div>
        <p className="text-sm font-semibold">CodePilot Assistant</p>
        <p className="text-xs text-muted-foreground">AI-powered code analysis</p>
      </div>
      <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
        <Sparkles className="size-3" />
        Demo
      </span>
    </div>
  );
}

interface PromptSelectorProps {
  prompts: DemoPrompt[];
  selectedId: string;
  onSelect: (prompt: DemoPrompt) => void;
}

function PromptSelector({ prompts, selectedId, onSelect }: PromptSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Demo prompt types">
      {prompts.map((prompt) => (
        <button
          key={prompt.id}
          type="button"
          role="tab"
          aria-selected={selectedId === prompt.id}
          onClick={() => onSelect(prompt)}
          className={cn(
            "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
            selectedId === prompt.id
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-border/60 text-muted-foreground hover:bg-muted/50 hover:text-foreground",
          )}
        >
          {prompt.label}
        </button>
      ))}
    </div>
  );
}

function UserPrompt({ prompt }: { prompt: string }) {
  return (
    <div className="flex gap-3 rounded-lg border border-border/40 bg-muted/20 p-4">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
        <User className="size-3.5" />
      </span>
      <p className="text-sm leading-relaxed">{prompt}</p>
    </div>
  );
}

interface GenerateButtonProps {
  isGenerating: boolean;
  onGenerate: () => void;
}

function GenerateButton({ isGenerating, onGenerate }: GenerateButtonProps) {
  return (
    <div className="flex justify-end">
      <Button
        variant="gradient"
        onClick={onGenerate}
        disabled={isGenerating}
        className="min-w-[140px]"
      >
        {isGenerating ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Analyzing…
          </>
        ) : (
          <>
            <Sparkles className="size-4" />
            Generate
          </>
        )}
      </Button>
    </div>
  );
}

interface ResponsePanelProps {
  displayedText: string;
  isGenerating: boolean;
  isTyping: boolean;
  hasGenerated: boolean;
}

function ResponsePanel({
  displayedText,
  isGenerating,
  isTyping,
  hasGenerated,
}: ResponsePanelProps) {
  return (
    <AnimatePresence mode="wait">
      {(isGenerating || hasGenerated) && (
        <motion.div
          key="response"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={defaultTransition}
          className="overflow-hidden"
        >
          <div className="flex gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Bot className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1" aria-live="polite" aria-atomic="true">
              {isGenerating ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin text-primary" aria-hidden="true" />
                  Analyzing your code…
                </div>
              ) : (
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {displayedText}
                  {isTyping && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-primary"
                      aria-hidden="true"
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
