import { useState, useEffect } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ArrowUpRight } from "lucide-react";

export function useGarageUser() {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) setUser(data.session?.user ?? null);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) =>
      setUser(session?.user ?? null),
    );
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);
  return user;
}
export function GarageAuth({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + "/reset-password",
        });
        setNotice(
          error
            ? "Не вдалося надіслати лист. Спробуй пізніше."
            : "Якщо цей email зареєстрований, лист для відновлення вже в дорозі.",
        );
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/garage" },
        });
        if (error)
          setNotice("Не вдалося створити акаунт. Перевір email та пароль або спробуй пізніше.");
        else if (data.session) onOpenChange(false);
        else setNotice("Перевір пошту та підтвердь email. Після цього увійди до свого гаража.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setNotice("Не вдалося увійти. Перевір email, пароль і підтвердження пошти.");
        else onOpenChange(false);
      }
    } catch {
      setNotice("Не вдалося з’єднатися. Перевір інтернет і спробуй ще раз.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>
          {mode === "signup"
            ? "Створи свій LUBE Гараж"
            : mode === "reset"
              ? "Віднови доступ"
              : "З поверненням у LUBE Гараж"}
        </DialogTitle>
        <DialogDescription>
          Тільки email і пароль. Без додаткової анкети. Демо-маршрут не є твоїм замовленням.
        </DialogDescription>
        <form onSubmit={submit} className="auth-form">
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {mode !== "reset" && (
            <label>
              Пароль
              <input
                type="password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                minLength={8}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          )}
          <button className="primary-button" type="submit" disabled={busy}>
            <span className="button-label">
              {busy
                ? "Зачекай…"
                : mode === "signup"
                  ? "Створити гараж"
                  : mode === "reset"
                    ? "Надіслати лист"
                    : "Увійти"}
              <ArrowUpRight size={17} />
            </span>
          </button>
          {notice && (
            <p className="auth-notice" role="status">
              {notice}
            </p>
          )}
        </form>
        <div className="flex justify-between gap-4">
          <button
            className="text-link"
            onClick={() => {
              setMode(mode === "signup" ? "login" : "signup");
              setNotice("");
            }}
          >
            {mode === "signup" ? "Вже є гараж? Увійти" : "Ще немає гаража? Створити"}
          </button>
          <button
            className="text-link"
            onClick={() => {
              setMode("reset");
              setNotice("");
            }}
          >
            Забув пароль?
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
