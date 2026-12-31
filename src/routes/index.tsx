import { catalogSearch } from "@/lib/catalog-search";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Check,
  ShieldCheck,
  ScanLine,
  MoveUpRight,
  Plus,
  Minus,
  ChevronRight,
} from "lucide-react";
import { Header, Footer, Catalog, Picker } from "@/components/luve";
import hero from "@/assets/luve-hero.asset.json";
import { estimateTurnkey } from "@/lib/calculator";
export const Route = createFileRoute("/")({
  validateSearch: catalogSearch,
  head: () => ({
    meta: [
      { title: "LUVE AVTO — Твоє авто зі США. Без зайвого." },
      {
        name: "description",
        content:
          "Знайдемо, перевіримо та доставимо твоє авто зі США під ключ. Автомобілі в наявності, прозора вартість і LUVE Гараж.",
      },
      { property: "og:title", content: "LUVE AVTO — Твоє авто зі США." },
      {
        property: "og:description",
        content: "Від аукціону до твоїх ключів. Новий автомобільний досвід.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
function Home() {
  const area = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [price, setPrice] = useState(12400);
  const [calc, setCalc] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);
  useEffect(() => {
    setReady(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dispose = () => {};
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
      if (cancelled) return;
      g.gsap.registerPlugin(s.ScrollTrigger);
      const ctx = g.gsap.context(() => {
        const entrance = g.gsap.timeline({
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "+=420",
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
          },
        });
        entrance
          .to(".hero-car", { "--bmw-lights": 1, duration: 0.28, ease: "power2.out" }, 0)
          .to(".hero-car", { "--bmw-brightness": 0.95, duration: 0.7, ease: "power2.inOut" }, 0.12)
          .to(
            ".hero-car",
            {
              "--bmw-x": "0px",
              "--bmw-y": "0px",
              "--bmw-scale": 1,
              duration: 0.72,
              ease: "power2.inOut",
            },
            0.22,
          )
          .to(".car-annotation", { opacity: 1, duration: 0.2 }, 0.8);
        g.gsap.to(".hero-proof", {
          x: -80,
          opacity: 0,
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        });
        g.gsap.fromTo(
          ".scan-beam",
          { left: "8%" },
          {
            left: "90%",
            scrollTrigger: {
              trigger: ".scan-section",
              start: "top 80%",
              end: "bottom 35%",
              scrub: 1,
            },
          },
        );
        g.gsap.from(".scan-proof", {
          y: 35,
          opacity: 0,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".scan-section",
            start: "top 65%",
            end: "center center",
            scrub: 1,
          },
        });
      }, area);
      dispose = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      dispose();
    };
  }, []);
  return (
    <div ref={area} data-client-ready={ready}>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-grid-lines" />
          <div className="hero-topline">
            <span className="eyebrow">
              <span className="green-dot" /> АВТО ЗІ США. БЕЗ ЗАЙВОГО.
            </span>
            <span className="hero-edition">USA → UKRAINE / EST. 2026</span>
          </div>
          <div className="hero-copy">
            <h1>
              ТВОЄ АВТО.
              <br />
              <span className="chrome-text">НОВА ІСТОРІЯ.</span>
            </h1>
            <p>
              Від аукціону в США — до ключів у твоїй руці.
              <br />
              Знайдемо. Перевіримо. Доставимо. Все під ключ.
            </p>
            <div className="hero-buttons">
              <Link to="/catalog" className="primary-button">
                Знайти своє авто <ArrowUpRight size={20} />
              </Link>
              <a href="#calculator" className="outline-button">
                Розрахувати вартість <Plus size={19} />
              </a>
            </div>
            <div className="hero-proof">
              <span>
                <ShieldCheck size={17} />
                Перевірка Carfax
              </span>
              <span>
                <Check size={17} />
                Прозора ціна
              </span>
              <span>
                <Check size={17} />
                Офіційний договір
              </span>
            </div>
          </div>
          <div className="hero-car">
            <div className="bmw-image-stage" data-testid="bmw-image-stage">
              <img
                src={hero.url}
                alt="BMW M4 Competition у графітовому кольорі"
                width={1366}
                height={768}
                fetchPriority="high"
                data-testid="bmw-original"
              />
              <img
                className="bmw-headlight bmw-headlight-near"
                src={hero.url}
                alt=""
                aria-hidden="true"
                width={1366}
                height={768}
              />
              <img
                className="bmw-headlight bmw-headlight-far"
                src={hero.url}
                alt=""
                aria-hidden="true"
                width={1366}
                height={768}
              />
              <span className="bmw-light-halo" aria-hidden="true" />
            </div>
            <div className="car-annotation">
              <span className="annotation-point" />
              <div>
                <small>ТВІЙ НАСТУПНИЙ?</small>
                <strong>BMW M4 Competition</strong>
                <span>Гортай — увімкни характер</span>
              </div>
              <ArrowUpRight size={17} />
            </div>
          </div>
          <div className="hero-savings">
            <span className="savings-top">
              <span /> ВИГОДА В ДЕТАЛЯХ
            </span>
            <strong>
              ДО <span>−32%</span>
            </strong>
            <small>приклад вигоди, не гарантія</small>
          </div>
          <div className="hero-bottom">
            <a href="#catalog" className="scroll-hint">
              <span>
                <ArrowDown size={17} />
              </span>
              ГОРТАЙ. ТУТ ТВОЄ АВТО.
            </a>
            <span className="hero-caption">
              НЕ ПРОСТО ПРИГАНЯЄМО.
              <br />
              <b>ЗАКОХУЄМО В АВТО.</b>
            </span>
            <span className="hero-page">
              01 <i>/ 05</i>
            </span>
          </div>
        </section>
        <div className="trust-strip">
          <span>ВЕЛИКИЙ ВИБІР. ПОВНИЙ КОНТРОЛЬ.</span>
          <strong className="copart">
            Copart<span>®</span>
          </strong>
          <strong className="iaai">
            IAA<span>I</span>
          </strong>
          <strong>
            CARFAX<sup>®</sup>
          </strong>
          <div className="trust-divider" />
          <span className="trust-guarantee">
            <ShieldCheck size={19} />
            Перевіряємо історію.
            <br />
            Не залишаємо питань.
          </span>
        </div>
        <Catalog />
        <section className="scan-section">
          <div className="scan-visual">
            <img src={hero.url} alt="Віртуальна перевірка автомобіля" loading="lazy" />
            <div className="scan-beam" />
            <span className="scan-corner">LUVE SCAN / 100%</span>
            <span className="scan-check check-one">
              <Check size={13} />
              CARFAX
            </span>
            <span className="scan-check check-two">
              <Check size={13} />
              ГЕОМЕТРІЯ
            </span>
          </div>
          <div className="scan-copy">
            <div className="section-label">
              <span /> ЖОДНИХ СЮРПРИЗІВ
            </div>
            <h2>
              Спочатку перевірка.
              <br />
              <span>Потім закоханість.</span>
            </h2>
            <p>
              Історія, пробіг, пошкодження. Ми бачимо більше, ніж красиве фото на аукціоні. І
              розповідаємо тобі все.
            </p>
            <div className="scan-proof">
              <ShieldCheck size={19} />
              <span>Carfax та історія авто</span>
              <Check size={17} />
            </div>
            <div className="scan-proof">
              <ScanLine size={19} />
              <span>Геометрія та стан кузова</span>
              <Check size={17} />
            </div>
            <div className="scan-proof">
              <Check size={19} />
              <span>Пробіг без прихованих кілометрів</span>
              <Check size={17} />
            </div>
            <small className="sample-note">
              Візуалізація перевірки, не звіт про конкретне авто.
            </small>
          </div>
        </section>
        <section id="calculator" className="calculator-section">
          <div>
            <div className="section-label">
              <span /> МЕНШЕ ЗАГАДОК. БІЛЬШЕ ВИГОДИ.
            </div>
            <h2>
              Мрія має ціну.
              <br />
              <span>Дізнайся свою.</span>
            </h2>
            <p>
              Вартість авто, доставка та оформлення —<br />в одному прозорому розрахунку.
            </p>
            <a href="#journey" className="text-link">
              Що входить у «під ключ» <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="calculator-card">
            <span className="eyebrow">
              LUVE CALCULATOR <span className="live-label">DEMO</span>
            </span>
            <label htmlFor="price">Вартість лота на аукціоні, $</label>
            <div className="price-input">
              <span>$</span>
              <input
                id="price"
                type="number"
                min="1000"
                max="100000"
                value={price}
                onChange={(e) => {
                  setPrice(Number(e.target.value));
                  setCalc(false);
                }}
              />
            </div>
            <div className="calc-line">
              <span>Орієнтовна доставка та збори</span>
              <b>$6,500</b>
            </div>
            <div className="calc-total">
              <span>Орієнтир під ключ</span>
              <strong>${estimateTurnkey(price).toLocaleString("en-US")}</strong>
            </div>
            <button className="primary-button" onClick={() => setCalc(true)}>
              Розрахувати моє авто <ArrowUpRight size={19} />
            </button>
            {calc && (
              <p className="calc-result" role="status">
                Орієнтир: ${estimateTurnkey(price).toLocaleString("en-US")}. Для точної пропозиції
                потрібні VIN, порт і тип двигуна.
              </p>
            )}
            <small>
              Демо-розрахунок, не митний калькулятор. $6 500 — умовні витрати; точна сума залежить
              від авто.
            </small>
          </div>
        </section>
        <section id="journey" className="journey-section">
          <div className="section-label">
            <span /> ВІД «ХОЧУ» ДО «МОЄ» <span className="section-code">[ 02 — МАРШРУТ ]</span>
          </div>
          <div className="section-heading">
            <h2>
              Ти обираєш авто.
              <br />
              <span>Ми — все інше.</span>
            </h2>
            <Link className="text-link" to="/garage">
              Стежити в LUVE Гараж <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="journey-grid">
            {[
              {
                n: "01",
                t: "Знаходимо",
                d: "Твій бюджет, твої побажання. Знаходимо правильні лоти.",
              },
              {
                n: "02",
                t: "Перевіряємо",
                d: "Історія Carfax, стан та кошторис. Купуємо тільки після твого «так».",
              },
              { n: "03", t: "Доставляємо", d: "Аукціон → порт → Україна. Ти бачиш кожен етап." },
              {
                n: "04",
                t: "Віддаємо ключі",
                d: "Розмитнення, відновлення, сертифікація. Ти просто сідаєш за кермо.",
              },
            ].map((s) => (
              <div className="journey-step" key={s.n}>
                <span>
                  {s.n}
                  <MoveUpRight size={22} />
                </span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="garage-banner">
          <div>
            <span className="eyebrow">ТВОЄ АВТО — ПІД ТВОЇМ КОНТРОЛЕМ</span>
            <h2>
              Це не кабінет.
              <br />
              Це твій <em>LUVE Гараж.</em>
            </h2>
            <p>
              Обрані авто, документи, доставка та твій менеджер.
              <br />
              Все в одному місці. Завжди поруч.
            </p>
            <Link className="primary-button" to="/garage">
              Відкрити мій гараж <ArrowUpRight size={19} />
            </Link>
          </div>
          <div className="garage-preview">
            <div className="preview-top">
              <span className="green-dot" /> МІЙ LUVE ГАРАЖ <span>↗</span>
            </div>
            <div className="preview-car">
              <img src={hero.url} alt="Демо автомобіль у LUVE Гараж" loading="lazy" />
              <div>
                <small>МОЯ НАСТУПНА ІСТОРІЯ</small>
                <strong>BMW M4 Competition</strong>
                <span>
                  <span className="green-dot" /> У дорозі до України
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
              <span>Аукціон</span>
              <span>В океані</span>
              <span>Твої ключі</span>
            </div>
          </div>
        </section>
        <section className="faq-section">
          <div>
            <div className="section-label">
              <span /> БЕЗ ЗАЙВИХ ПИТАНЬ
            </div>
            <h2>
              Все, що хочеш
              <br />
              <span>знати.</span>
            </h2>
          </div>
          <div className="faq-list">
            {[
              {
                q: "Що означає ціна «під ключ»?",
                a: "Це погоджена вартість автомобіля разом з аукціонними зборами, доставкою, розмитненням, відновленням і оформленням. Точний кошторис готується індивідуально до покупки.",
              },
              {
                q: "Як я можу стежити за доставкою?",
                a: "У LUVE Гараж зібрані етапи маршруту, фотографії та документи. В цьому концепті показано демо-доставку; реальний трекінг буде підключено окремо.",
              },
              {
                q: "Чи можна купити авто вже в Україні?",
                a: "Так. Обери вкладку «У наявності» в каталозі, відкрий авто та обговори перегляд із менеджером. Поточні лоти — демонстраційні.",
              },
              {
                q: "Як перевіряєте автомобіль до покупки?",
                a: "Перевіряємо історію Carfax, пробіг, тип пошкоджень і доступні матеріали аукціону. Реальні звіти потребують підключення сервісу перевірки.",
              },
            ].map((f, i) => (
              <div className="faq-item" key={f.q}>
                <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                  {f.q}
                  {faq === i ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                {faq === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
        <section className="closing-cta">
          <div>
            <span className="eyebrow">НАСТУПНА ЗУПИНКА — ТВОЯ МРІЯ</span>
            <h2>
              Ну що, <span>поїхали?</span>
            </h2>
          </div>
          <Link className="primary-button" to="/catalog">
            Знайти своє авто <ArrowUpRight size={22} />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
