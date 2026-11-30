import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Static sample of how the explanation engine will present a solution (Phase 3).
 * It only steps through hard-coded text — it does not solve anything — and is labelled as a sample.
 */
const STEPS = [
  { code: "a = int(input())", note: "نقرأ العدد الأول من المستخدم، ونحوّله من نص إلى عدد صحيح." },
  { code: "b = int(input())", note: "نفعل الشيء نفسه مع العدد الثاني." },
  { code: "print(a + b)", note: "نجمع العددين ونطبع الناتج على الشاشة." },
] as const;

export function StepExplainer() {
  const [index, setIndex] = useState(0);
  const step = STEPS[index] ?? STEPS[0];

  return (
    <figure className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
      <figcaption className="border-b border-border px-5 py-3 text-sm text-muted-foreground">
        <span className="font-bold text-foreground">المطلوب:</span> طباعة مجموع عددين.
        <span className="ms-2 text-xs">(مثال توضيحي لشكل الشرح)</span>
      </figcaption>

      <div dir="ltr" className="sample-code py-3 text-left text-[0.95rem] leading-8">
        {STEPS.map((s, i) => (
          <Button
            key={s.code}
            type="button"
            variant="ghost"
            aria-pressed={i === index}
            aria-label={`السطر ${i + 1}: ${s.code}`}
            onClick={() => setIndex(i)}
            className={`h-12 w-full justify-start rounded-none border-s-4 px-5 text-left font-mono text-[0.95rem] font-normal ${
              i === index
                ? "border-secondary bg-secondary/20"
                : "border-transparent hover:bg-primary-foreground/5"
            }`}
          >
            <span className="me-4 select-none opacity-50">{i + 1}</span>
            {s.code}
          </Button>
        ))}
      </div>

      <div className="px-5 py-4" aria-live="polite">
        <p className="min-h-14 text-base font-semibold leading-8 text-foreground">{step.note}</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-sm text-muted-foreground">
            الخطوة {index + 1} من {STEPS.length}
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
            >
              <ChevronRight aria-hidden="true" />
              السابقة
            </Button>
            <Button
              size="sm"
              onClick={() => setIndex((i) => Math.min(STEPS.length - 1, i + 1))}
              disabled={index === STEPS.length - 1}
            >
              التالية
              <ChevronLeft aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </figure>
  );
}