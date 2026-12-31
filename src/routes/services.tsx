import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Ship, ShieldCheck, Wrench, FileCheck, Car, ArrowUpRight } from "lucide-react";
import { Header, Footer } from "@/components/luve";
export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Послуги під ключ — LUVE AVTO" },
      {
        name: "description",
        content:
          "Підбір на аукціонах, перевірка Carfax, доставка, розмитнення, ремонт і сертифікація автомобіля.",
      },
      { property: "og:title", content: "Послуги — LUVE AVTO" },
      { property: "og:description", content: "Всі етапи від аукціону до ключів в одному місці." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});
function Services() {
  return (
    <>
      <Header />
      <main>
        <div className="page-intro">
          <span className="eyebrow">
            <span className="green-dot" /> ВСЕ ПІД КЛЮЧ
          </span>
          <h1>Твоє авто. Наші турботи.</h1>
          <p>
            Один маршрут замість десятка підрядників. Від першого лота до готового автомобіля — все
            в LUVE.
          </p>
        </div>
        <div className="services-grid">
          {[
            {
              Icon: Search,
              t: "Підбір на аукціонах",
              d: "Copart та IAAI. Обираємо лоти під твій бюджет і побажання. Узгоджуємо кошторис до викупу.",
            },
            {
              Icon: ShieldCheck,
              t: "Перевірка історії",
              d: "Carfax, пробіг та тип пошкоджень. Щоб рішення спиралося на факти, а не лише на фото.",
            },
            {
              Icon: Ship,
              t: "Доставка та логістика",
              d: "Від аукціону до порту та України. Етапи доставки й документи у твоєму LUVE Гараж.",
            },
            {
              Icon: FileCheck,
              t: "Розмитнення",
              d: "Документальний супровід і митне оформлення. Індивідуальний розрахунок за характеристиками авто.",
            },
            {
              Icon: Wrench,
              t: "Відновлення та сервіс",
              d: "Діагностика, ремонт кузова та технічне обслуговування. Погоджений план робіт без сюрпризів.",
            },
            {
              Icon: Car,
              t: "Сертифікація та продаж",
              d: "Підготовка до реєстрації, автомобілі в наявності та допомога з продажем твого авто.",
            },
          ].map((s) => (
            <article className="service-card" key={s.t}>
              <s.Icon size={28} />
              <h2>{s.t}</h2>
              <p>{s.d}</p>
              <Link className="text-link" to="/garage">
                Обговорити в LUVE Гараж <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
