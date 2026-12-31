import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ShieldCheck, Ship, Heart } from "lucide-react";
import { Header, Footer } from "@/components/luve";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Про LUBE — LUBE AVTO" },
      {
        name: "description",
        content:
          "LUBE AVTO — новий досвід покупки автомобілів зі США. Прозорість, перевірка та повний супровід.",
      },
      { property: "og:title", content: "Про LUBE AVTO" },
      { property: "og:description", content: "Не просто приганяємо. Закохуємо в авто." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});
function About() {
  return (
    <>
      <Header />
      <main>
        <div className="page-intro">
          <span className="eyebrow">
            <span className="green-dot" /> ЗНАЙОМСТВО З LUBE
          </span>
          <h1>
            Не просто приганяємо.
            <br />
            Закохуємо в авто.
          </h1>
          <p>
            LUBE AVTO — концепт нового автомобільного досвіду на основі структури «Любе Авто». Ми
            збираємо підбір, перевірку, доставку та супровід в один зрозумілий маршрут.
          </p>
          <Link className="primary-button" to="/catalog">
            <span className="button-label">
              Знайти свою історію <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>
        <div className="services-grid">
          {[
            {
              Icon: ShieldCheck,
              t: "Прозорість",
              d: "Ти знаєш історію авто, склад ціни та наступний крок.",
            },
            {
              Icon: Ship,
              t: "Один маршрут",
              d: "Менше зайвих дій. Від аукціону до ключів — зрозумілий шлях.",
            },
            {
              Icon: Heart,
              t: "Твій LUBE Гараж",
              d: "Твої авто та документи поруч. Без пошуку по десятках чатів.",
            },
          ].map((s) => (
            <article className="service-card" key={s.t}>
              <s.Icon size={30} />
              <h2>{s.t}</h2>
              <p>{s.d}</p>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
