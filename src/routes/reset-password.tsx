import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Header, Footer } from "@/components/luve";
export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Відновити пароль — LUBE Гараж" },
      { name: "description", content: "Безпечно віднови доступ до LUBE Гараж." },
      { property: "og:title", content: "Відновити доступ — LUBE AVTO" },
      { property: "og:description", content: "Новий пароль для твого гаража." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Reset,
});
function Reset() {
  const [allowed, setAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const recovery = hash.get("type") === "recovery";
    supabase.auth.getSession().then(({ data }) => {
      if (recovery && data.session) setAllowed(true);
    });
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setAllowed(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!allowed) return;
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      setNotice(
        error
          ? "Не вдалося змінити пароль. Запроси новий лист відновлення."
          : "Пароль змінено. Тепер можеш відкрити свій гараж.",
      );
      if (!error) setAllowed(false);
    } catch {
      setNotice("Помилка з’єднання. Спробуй пізніше.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Header />
      <main className="page-intro" style={{ minHeight: "70vh" }}>
        <h1>
          Новий пароль.
          <br />
          Новий старт.
        </h1>
        <div className="calculator-card" style={{ maxWidth: 440 }}>
          {allowed ? (
            <form className="auth-form" onSubmit={submit}>
              <label>
                Новий пароль
                <input
                  type="password"
                  minLength={8}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <button type="submit" className="primary-button" disabled={busy}>
                <span className="button-label">
                  {busy ? "Зачекай…" : "Зберегти пароль"}
                </span>
              </button>
            </form>
          ) : (
            <p>
              Відкрий цю сторінку через лист відновлення пароля. Запросити лист можна у формі входу.
            </p>
          )}
          {notice && (
            <p role="status" className="auth-notice">
              {notice}
            </p>
          )}
          <Link className="text-link" to="/garage">
            Повернутися в LUBE Гараж ↗
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
