import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isAllowedEmail } from "@/lib/admin/queue";

export const Route = createFileRoute("/admin/login")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Вход · ERRE JOTA админка" },
      { name: "description", content: "Внутренняя панель ERRE JOTA." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Вход · ERRE JOTA админка" },
      { property: "og:description", content: "Внутренняя панель ERRE JOTA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user && isAllowedEmail(data.user.email)) throw redirect({ to: "/admin" });
  },
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!isAllowedEmail(email)) {
      setError("Этот адрес не имеет доступа.");
      return;
    }
    setBusy(true);
    const { data, error: err } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);
    if (err || !data.user) {
      setError("Неверный адрес или пароль.");
      return;
    }
    if (!isAllowedEmail(data.user.email)) {
      await supabase.auth.signOut();
      setError("Этот адрес не имеет доступа.");
      return;
    }
    navigate({ to: "/admin", replace: true });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-border p-6"
      >
        <h1 className="text-xl font-semibold">Вход в админку</h1>
        <label className="block text-sm">
          Email
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block min-h-11 w-full rounded-xl border border-input bg-background px-3"
          />
        </label>
        <label className="block text-sm">
          Пароль
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block min-h-11 w-full rounded-xl border border-input bg-background px-3"
          />
        </label>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="min-h-11 w-full rounded-full bg-primary font-medium text-primary-foreground disabled:opacity-60"
        >
          {busy ? "Входим…" : "Войти"}
        </button>
      </form>
    </div>
  );
}
