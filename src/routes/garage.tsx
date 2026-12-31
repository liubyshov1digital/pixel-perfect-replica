import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Car,
  Heart,
  FileText,
  Ship,
  MessageCircle,
  CheckCircle2,
  ArrowUpRight,
  LockKeyhole,
} from "lucide-react";
import { Header, Footer } from "@/components/luve";
import hero from "@/assets/luve-hero.asset.json";
import { GarageAuth, useGarageUser } from "@/components/garage-auth";
import { supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/garage")({
  head: () => ({
    meta: [
      { title: "LUBE Гараж — твоє авто під контролем" },
      {
        name: "description",
        content:
          "Обрані авто, маршрут доставки, документи та підтримка в одному просторі LUBE Гараж.",
      },
      { property: "og:title", content: "Твій LUBE Гараж" },
      { property: "og:description", content: "Це не кабінет. Це твій гараж." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Garage,
});
function Garage() {
  const user = useGarageUser();
  const [tab, setTab] = useState("Мої авто");
  const [signin, setSignin] = useState(false);
  return (
    <>
      <Header />
      <main className="garage-layout">
        <aside className="garage-sidebar">
          <small>ТВІЙ LUBE ГАРАЖ</small>
          {[
            { t: "Мої авто", Icon: Car },
            { t: "Обрані", Icon: Heart },
            { t: "Доставка", Icon: Ship },
            { t: "Документи", Icon: FileText },
            { t: "Підтримка", Icon: MessageCircle },
          ].map((s) => (
            <button className={tab === s.t ? "active" : ""} key={s.t} onClick={() => setTab(s.t)}>
              <s.Icon size={16} />
              {s.t}
            </button>
          ))}
        </aside>
        <div className="garage-main">
          <div className="garage-title">
            <div>
              <h1>Привіт, автолюбителю.</h1>
              <p>Твоє наступне авто вже ближче. Зазирни, як все працюватиме.</p>
            </div>
            <span className="demo-label">DEMO ГАРАЖ</span>
          </div>
          {tab === "Мої авто" && (
            <>
              <div className="garage-preview">
                <div className="preview-top">
                  <span className="green-dot" /> МОЯ НАСТУПНА ІСТОРІЯ <span>DEMO</span>
                </div>
                <div className="preview-car">
                  <img src={hero.url} alt="BMW M4 Competition у демо-гаражі" />
                  <div>
                    <small>2022 • 3.0 TWINPOWER TURBO</small>
                    <strong>BMW M4 Competition</strong>
                    <span>
                      <span className="green-dot" /> В океані — демо-статус
                    </span>
                  </div>
                </div>
                <div className="preview-progress">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="preview-bottom">
                  <span>Викуплено</span>
                  <span>В океані</span>
                  <span>Твої ключі</span>
                </div>
              </div>
              <div className="dashboard-panels">
                <div className="dashboard-panel">
                  <h3>Погоджений бюджет</h3>
                  <strong>$48,900</strong>
                  <p>Приклад кошторису під ключ. Не реальне замовлення.</p>
                </div>
                <div className="dashboard-panel">
                  <h3>Все на одному екрані</h3>
                  <p>
                    Маршрут доставки, документи та супровід. Перемикай розділи ліворуч, щоб побачити
                    концепт.
                  </p>
                </div>
              </div>
            </>
          )}
          {tab === "Обрані" && (
            <>
              <div className="dashboard-panel">
                <h3>Знайди авто, яке запам’ятається.</h3>
                <p>
                  Збереження в каталозі зараз працює лише під час перегляду. Постійні обрані будуть
                  доступні після підключення акаунтів.
                </p>
                <Link className="primary-button" to="/catalog">
                  <span className="button-label">
                    Перейти до каталогу <ArrowUpRight size={16} />
                  </span>
                </Link>
              </div>
            </>
          )}
          {tab === "Доставка" && (
            <div className="timeline-list">
              {[
                { t: "Авто викуплено", d: "Демо: лот підтверджено на аукціоні.", s: "Завершено" },
                {
                  t: "Доставлено до порту",
                  d: "Демо: авто підготовлено до відправлення.",
                  s: "Завершено",
                },
                { t: "В океані", d: "Демо: контейнер прямує до Європи.", s: "Поточний етап" },
                {
                  t: "Розмитнення та відновлення",
                  d: "Наступний крок після прибуття.",
                  s: "Попереду",
                },
                { t: "Твої ключі", d: "Готове авто чекає на зустріч.", s: "Попереду" },
              ].map((s) => (
                <div className="timeline-row" key={s.t}>
                  <CheckCircle2 size={21} />
                  <div>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                  <small>{s.s}</small>
                </div>
              ))}
              <p className="sample-note">Це приклад маршруту. Живий трекінг поки не підключений.</p>
            </div>
          )}
          {tab === "Документи" && (
            <div className="dashboard-panel">
              <h3>Всі документи. Одне місце.</h3>
              <p>
                Договір, інвойс, звіт перевірки, транспортні й митні документи з’являться тут для
                твого замовлення. У демо приватних документів немає.
              </p>
              <LockKeyhole className="text-primary" size={30} />
            </div>
          )}
          {tab === "Підтримка" && (
            <div className="dashboard-panel">
              <h3>Твій менеджер завжди поруч.</h3>
              <p>
                Це місце для запитань про лот, доставку та оформлення. Реальний чат і Telegram
                підключимо пізніше — зараз повідомлення нікуди не надсилаються.
              </p>
              <Link className="text-link" to="/services">
                Дізнатись про послуги <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
          <div className="garage-signin">
            <p>
              {user
                ? `Ти увійшов як ${user.email ?? "клієнт"}. Показаний маршрут залишається демонстраційним. Реальні замовлення ще не імпортовані.`
                : "Це відкритий демо-гараж. Для власних авто та приватних даних потрібен акаунт."}
            </p>
            {user ? (
              <button className="outline-button" onClick={() => supabase.auth.signOut()}>
                Вийти з акаунта
              </button>
            ) : (
              <button className="primary-button" onClick={() => setSignin(true)}>
                <span className="button-label">
                  Увійти / Створити гараж <ArrowUpRight size={17} />
                </span>
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <GarageAuth open={signin} onOpenChange={setSignin} />
    </>
  );
}
