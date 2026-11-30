import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Braces, Landmark } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Brand } from "@/components/brand";
import { useAuth } from "@/hooks/use-auth";
import { PLATFORMS } from "@/lib/platforms";
import studyScene from "@/assets/thanwy-study-scene.jpg";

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
  const accountLabel = !loading && user ? "لوحتي" : "تسجيل الدخول";

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Brand />
          <Button asChild size="sm" variant="outline">
            <Link to={destination}>{accountLabel}</Link>
          </Button>
        </div>
      </header>

      <section className="relative isolate flex min-h-[470px] items-center overflow-hidden bg-primary md:min-h-[540px]">
        <img
          src={studyScene}
          alt=""
          width={1600}
          height={1104}
          fetchPriority="high"
          className="hero-photo absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-shade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 text-right sm:px-8 md:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-sm border border-primary-foreground/30 bg-primary/35 px-3 py-1 text-sm font-semibold text-primary-foreground">
              <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
              مساعدك الدراسي
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl">
              افهم التمرين قبل أن تحلّه.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-8 text-primary-foreground/90 sm:text-lg">
              تعرّف على مسارات التعلّم وخطوات الشرح التي سيقدّمها مساعدك الدراسي، مع أمثلة توضيحية بالعربية.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" variant="secondary">
                <Link to={destination}>
                  {!loading && user ? "افتح لوحتك" : "ابدأ بإنشاء حساب"}
                  <ArrowLeft aria-hidden="true" />
                </Link>
              </Button>
              <a
                href="#platforms"
                className="inline-flex min-h-10 items-center gap-2 px-2 text-sm font-semibold text-primary-foreground underline-offset-4 hover:underline"
              >
                المنصات المدعومة
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-12 text-primary-foreground sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.9fr)] md:items-center">
          <div>
            <p className="text-sm font-bold text-secondary">مثال توضيحي</p>
            <h2 className="mt-2 text-2xl font-extrabold">خطوة صغيرة، وفكرة أوضح</h2>
            <p className="mt-3 max-w-xl leading-8 text-primary-foreground/85">
              في النسخة القادمة، سيشرح المساعد الحل خطوة بخطوة. هذا المثال يوضّح شكل الشرح فقط.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-semibold">المطلوب: طباعة مجموع عددين.</p>
            <pre dir="ltr" className="sample-code overflow-x-auto rounded-md border border-primary-foreground/15 p-4 text-left text-sm leading-7">
              {`a = int(input())\nb = int(input())\nprint(a + b)`}
            </pre>
            <p className="text-sm leading-7 text-primary-foreground/80">
              نقرأ العددين، نحوّلهما إلى أعداد صحيحة، ثم نجمعهما ونطبع الناتج.
            </p>
          </div>
        </div>
      </section>

      <section id="platforms" className="bg-background py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-primary">مسارات التعلّم</p>
              <h2 className="mt-2 text-2xl font-extrabold text-foreground">المنصات المدعومة</h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              تظهر حالة كل مسار بوضوح؛ لا شيء هنا يوحي بأن محرك الحل يعمل قبل موعده.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORMS.map((platform) => {
              const PlatformIcon = platform.id === "sprix" ? Landmark : Braces;
              return (
                <li key={platform.id} className="rounded-md border border-border bg-card p-5 text-card-foreground">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-md bg-secondary/60 text-secondary-foreground">
                      <PlatformIcon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="rounded-sm bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                      المرحلة {platform.phase}
                    </span>
                  </div>
                  <h3 className="mt-4 font-extrabold">{platform.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary">{platform.subject}</p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{platform.description}</p>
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
