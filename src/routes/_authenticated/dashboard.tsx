import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Braces, Landmark, LogOut } from "lucide-react";

import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { PLATFORMS } from "@/lib/platforms";

const profileQueryOptions = (userId: string) =>
  queryOptions({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", userId)
        .maybeSingle();
      if (error) throw new Error("تعذّر تحميل بيانات الحساب.");
      return data;
    },
  });

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "لوحة الطالب | مساعد ثانوي" },
      {
        name: "description",
        content: "لوحة الطالب والأنشطة ومسارات التعلّم في مساعد ثانوي.",
      },
      { property: "og:title", content: "لوحة الطالب | مساعد ثانوي" },
      {
        property: "og:description",
        content: "لوحة الطالب والأنشطة ومسارات التعلّم في مساعد ثانوي.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQueryOptions(context.user.id)),
  component: Dashboard,
});

function Dashboard() {
  const { user } = Route.useRouteContext();
  const { data: profile } = useSuspenseQuery(profileQueryOptions(user.id));
  const { user: authUser } = useAuth();
  const metadataName = authUser?.user_metadata["full_name"];
  const displayName =
    profile?.full_name?.trim() ||
    (typeof metadataName === "string" ? metadataName : null) ||
    user.email ||
    "طالبنا";

  async function handleSignOut() {
    await supabase.auth.signOut();
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Brand />
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            <LogOut aria-hidden="true" />
            تسجيل الخروج
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <div className="border-b border-border pb-7">
          <p className="text-sm font-bold text-primary">لوحة الطالب</p>
          <h1 className="mt-2 text-3xl font-extrabold">أهلًا، {displayName}</h1>
          <p dir="ltr" className="mt-2 w-fit text-sm text-muted-foreground">
            {user.email}
          </p>
        </div>

        <section className="py-8" aria-labelledby="activity-heading">
          <h2 id="activity-heading" className="mb-4 text-xl font-extrabold">
            أنشطتك
          </h2>
          <div className="rounded-md border border-dashed border-primary/35 bg-muted/45 px-5 py-7 text-center">
            <p className="font-bold">لا توجد أنشطة بعد.</p>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-muted-foreground">
              سيظهر هنا سجل أسئلتك وشروحاتك عند إطلاق محرك الحل في مرحلة لاحقة.
            </p>
          </div>
        </section>

        <section className="border-t border-border py-8" aria-labelledby="platforms-heading">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <h2 id="platforms-heading" className="text-xl font-extrabold">
              المنصات
            </h2>
            <p className="text-sm text-muted-foreground">المسارات المخطط تفعيلها</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORMS.map((platform) => {
              const PlatformIcon = platform.id === "sprix" ? Landmark : Braces;
              return (
                <li key={platform.id} className="flex items-center gap-4 rounded-md border border-border bg-card p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-secondary/60 text-secondary-foreground">
                    <PlatformIcon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold">{platform.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">يُفعَّل في المرحلة {platform.phase}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}