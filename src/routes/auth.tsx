import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LogIn, UserRoundPlus } from "lucide-react";

import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { isSignupPasswordValid } from "@/lib/auth-validation";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "الدخول أو إنشاء حساب | مساعد ثانوي" },
      {
        name: "description",
        content: "أنشئ حسابًا أو سجّل الدخول إلى لوحة الطالب في مساعد ثانوي.",
      },
      { property: "og:title", content: "الدخول أو إنشاء حساب | مساعد ثانوي" },
      {
        property: "og:description",
        content: "أنشئ حسابًا أو سجّل الدخول إلى لوحة الطالب في مساعد ثانوي.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

type AuthMode = "login" | "signup";

function authErrorMessage(message: string): string {
  const normalized = message.toLowerCase();
  if (normalized.includes("invalid login credentials")) {
    return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  }
  if (normalized.includes("already registered") || normalized.includes("already been registered")) {
    return "هذا البريد مسجّل بالفعل. جرّب تسجيل الدخول.";
  }
  if (normalized.includes("email not confirmed")) {
    return "فعّل بريدك الإلكتروني من رسالة التأكيد أولًا.";
  }
  if (normalized.includes("password")) {
    return "استخدم كلمة مرور من 8 أحرف على الأقل.";
  }
  if (normalized.includes("rate limit")) {
    return "حاول مرة أخرى بعد قليل.";
  }
  return "حدث خطأ غير متوقع. حاول مرة أخرى.";
}

function AuthPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) void navigate({ to: "/dashboard", replace: true });
  }, [navigate, user]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (mode === "signup" && !isSignupPasswordValid(password)) {
      setError("كلمة المرور يجب ألا تقل عن 8 أحرف.");
      return;
    }

    setBusy(true);
    try {
      if (mode === "signup") {
        const { error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo: `${window.location.origin}/auth`,
          },
        });
        if (signUpError) {
          setError(authErrorMessage(signUpError.message));
          return;
        }
        setNotice("تم إنشاء الحساب. افتح رسالة التأكيد في بريدك، ثم سجّل الدخول.");
        setMode("login");
        setPassword("");
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) {
        setError(authErrorMessage(signInError.message));
        return;
      }
      await navigate({ to: "/dashboard" });
    } catch {
      setError("تعذّر إكمال الطلب. حاول مرة أخرى.");
    } finally {
      setBusy(false);
    }
  }

  if (loading || user) {
    return (
      <main className="grid min-h-screen place-items-center bg-background px-5">
        <p role="status" className="text-sm font-semibold text-muted-foreground">
          جارٍ التحميل…
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-muted/50 px-5 py-8 sm:py-12">
      <div className="mx-auto max-w-md">
        <div className="mb-8 flex justify-center">
          <Brand />
        </div>
        <section className="rounded-md border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-7">
          <div className="mb-6">
            <p className="text-sm font-bold text-primary">أهلًا بك</p>
            <h1 className="mt-2 text-2xl font-extrabold">
              {mode === "login" ? "سجّل الدخول إلى حسابك" : "أنشئ حسابًا جديدًا"}
            </h1>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              تابع إلى لوحة الطالب في مساعد ثانوي.
            </p>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-1 rounded-md bg-muted p-1" role="tablist" aria-label="نوع الحساب">
            <Button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              variant={mode === "login" ? "default" : "ghost"}
              className="w-full"
              onClick={() => {
                setMode("login");
                setError(null);
                setNotice(null);
              }}
            >
              تسجيل الدخول
            </Button>
            <Button
              type="button"
              role="tab"
              aria-selected={mode === "signup"}
              variant={mode === "signup" ? "default" : "ghost"}
              className="w-full"
              onClick={() => {
                setMode("signup");
                setError(null);
                setNotice(null);
              }}
            >
              حساب جديد
            </Button>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="full-name">الاسم</Label>
                <Input
                  id="full-name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                id="email"
                dir="ltr"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                dir="ltr"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
                {...(mode === "signup" ? { minLength: 8 } : {})}
              />
            </div>

            {error && (
              <p role="alert" className="rounded-sm bg-destructive/10 px-3 py-2 text-sm font-semibold text-destructive">
                {error}
              </p>
            )}
            {notice && (
              <p role="status" className="rounded-sm bg-secondary/40 px-3 py-2 text-sm font-semibold text-secondary-foreground">
                {notice}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={busy}>
              {busy ? (
                "جارٍ التنفيذ…"
              ) : mode === "login" ? (
                <>
                  <LogIn aria-hidden="true" />
                  دخول
                </>
              ) : (
                <>
                  <UserRoundPlus aria-hidden="true" />
                  إنشاء الحساب
                </>
              )}
            </Button>
          </form>
        </section>
        <div className="mt-5 flex justify-center">
          <Button asChild variant="link" size="sm">
            <Link to="/">
              <ArrowLeft aria-hidden="true" />
              العودة إلى الرئيسية
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}