import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Braces, Landmark } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Brand } from "@/components/brand";
import { useAuth } from "@/hooks/use-auth";
import { PLATFORMS } from "@/lib/platforms";
import { StepExplainer } from "@/components/step-explainer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مساعد ثانوي | افهم التمرين قبل أن تحلّه" },
      {
        name: "description",
        content: "مساحة تعليمية لطلاب المرحلة الثانوية لفهم التمارين والتعرّف على مسارات البرمجة.",
      },
      { property: "og:title", content: "مساعد ثانوي | افهم التمرين قبل أن تحلّه" },
      {
        property: "og:description",
        content: "مساحة تعليمية لطلاب المرحلة الثانوية لفهم التمارين والتعرّف على مسارات البرمجة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { user, loading } = useAuth();
  const destination = user ? "/dashboard" : "/auth";
  const signedIn = !loading && user;

  return (
    <main className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Brand />
          <Button asChild size="sm" variant="outline">
            <Link to={destination}>{signedIn ? "لوحتي" : "تسجيل الدخول"}</Link>
          </Button>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 sm:px-8 md:grid-cols-2 md:items-center md:gap-14 md:pb-24 md:pt-16">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.3] text-foreground sm:text-5xl">
            افهم التمرين
            <br />
            قبل أن تحلّه.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-9 text-muted-foreground">
            سنشرح لك كل تمرين بالعربية، سطرًا بسطر. جرّب شكل الشرح الآن؛ ومحرك الحل نفسه قادم في المرحلة الثالثة.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link to={destination}>
                {signedIn ? "افتح لوحتك" : "ابدأ بإنشاء حساب"}
                <ArrowLeft aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <StepExplainer />
      </section>

      <section id="platforms" className="border-t border-border bg-card/60 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-2xl font-extrabold text-foreground">المنصات المدعومة</h2>
          <p className="mt-2 max-w-lg text-sm leading-7 text-muted-foreground">
            كل منصة تظهر بحالتها الحقيقية؛ لا شيء يعمل قبل موعده.
          </p>
          <ul className="mt-6 divide-y divide-border rounded-md border border-border bg-card">
            {PLATFORMS.map((platform) => {
              const PlatformIcon = platform.id === "sprix" ? Landmark : Braces;
              return (
                <li key={platform.id} className="flex items-start gap-4 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
                      <PlatformIcon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-extrabold">{platform.name}</h3>
                      <span className="text-sm text-muted-foreground">{platform.subject}</span>
                    </div>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">{platform.description}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary/50 px-3 py-1 text-xs font-bold text-secondary-foreground">
                    المرحلة {platform.phase}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <footer className="border-t border-border py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-muted-foreground sm:px-8">
          <Brand />
          <span>نسخة المرحلة الأولى</span>
        </div>
      </footer>
    </main>
  );
}
