import { Link, useSearch, useNavigate } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Send,
  UserRound,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Heart,
  Fuel,
  Gauge,
  Check,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import hero from "@/assets/luve-hero.asset.json";
import { BackgroundDrive } from "@/components/background-drive";

export const cars = [
  {
    id: "bmw",
    name: "BMW M4 Competition",
    year: 2022,
    engine: "3.0 л • Бензин",
    miles: "38 000 км",
    price: 48900,
    status: "У наявності",
    type: "Купе",
    image: hero.url,
  },
  {
    id: "audi",
    name: "Audi Q5 Premium Plus",
    year: 2021,
    engine: "2.0 л • Бензин",
    miles: "52 000 км",
    price: 26900,
    status: "У дорозі",
    type: "Кросовер",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "tesla",
    name: "Tesla Model 3 Long Range",
    year: 2022,
    engine: "Електро • AWD",
    miles: "41 000 км",
    price: 24500,
    status: "У наявності",
    type: "Седан",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=85",
  },
];
export function Brand() {
  return (
    <span className="brand">
      LUVE<span className="brand-slash">//</span>
      <span className="brand-avto">AVTO</span>
      <span className="brand-dot" />
    </span>
  );
}
export function Header() {
  const [menu, setMenu] = useState(false);
  const [tg, setTg] = useState(false);
  return (
    <>
      <header className="header">
        <Link to="/" aria-label="LUVE AVTO — головна">
          <Brand />
        </Link>
        <nav className="desktop-nav">
          <Link to="/catalog">
            Автомобілі <span className="nav-count">03</span>
          </Link>
          <a href="/#journey">Як це працює</a>
          <Link to="/services">Послуги</Link>
          <Link to="/about">Про LUVE</Link>
        </nav>
        <div className="header-actions">
          <button className="telegram-button" onClick={() => setTg(true)}>
            <Send size={16} />
            <span>Telegram</span>
            <small>Скоро</small>
          </button>
          <Link className="garage-button" to="/garage">
            <UserRound size={16} />
            <span>LUVE Гараж</span>
            <ArrowUpRight size={15} />
          </Link>
          <button className="mobile-menu" aria-label="Відкрити меню" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {menu && (
        <nav className="mobile-nav">
          <Link to="/catalog" onClick={() => setMenu(false)}>
            Автомобілі
          </Link>
          <Link to="/services" onClick={() => setMenu(false)}>
            Послуги
          </Link>
          <Link to="/about" onClick={() => setMenu(false)}>
            Про LUVE
          </Link>
          <Link to="/garage" onClick={() => setMenu(false)}>
            LUVE Гараж
          </Link>
        </nav>
      )}
      <Dialog open={tg} onOpenChange={setTg}>
        <DialogContent>
          <DialogTitle>LUVE у Telegram. Скоро.</DialogTitle>
          <DialogDescription>
            Бот ще в розробці. Тут можна буде отримувати нові лоти та стежити за доставкою авто.
          </DialogDescription>
          <Link to="/garage" className="primary-button" onClick={() => setTg(false)}>
            Зазирнути в LUVE Гараж <ArrowRight size={17} />
          </Link>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Footer() {
  return (
    <>
      <footer className="footer">
        <div>
          <Link to="/">
            <Brand />
          </Link>
          <p>Твоє авто. Твоя історія. Наш маршрут.</p>
        </div>
        <div className="footer-links">
          <Link to="/catalog">Автомобілі</Link>
          <Link to="/services">Послуги</Link>
          <Link to="/garage">LUVE Гараж</Link>
        </div>
        <small>© 2026 LUVE AVTO. Концепт нового досвіду.</small>
      </footer>
      <BackgroundDrive />
    </>
  );
}
export function Picker({
  label,
  value,
  values,
  onChange,
}: {
  label: string;
  value: string;
  values: string[];
  onChange: (v: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="filter-select">
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        {values.map((v) => (
          <SelectItem value={v} key={v}>
            {v}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function Catalog({ full = false }: { full?: boolean }) {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const status = ["Усі автомобілі", "У наявності", "У дорозі"].includes(search.status ?? "")
    ? search.status!
    : "Усі автомобілі";
  const brand = ["BMW", "Audi", "Tesla"].includes(search.brand ?? "") ? search.brand! : "Усі марки";
  const body = ["Купе", "Седан", "Кросовер"].includes(search.body ?? "")
    ? search.body!
    : "Будь-який кузов";
  const budget = search.budget === "До $30 000" ? search.budget : "Будь-який бюджет";
  const update = (
    values: Partial<{ status: string; brand: string; body: string; budget: string }>,
  ) =>
    navigate({ to: full ? "/catalog" : "/", search: { ...search, ...values }, resetScroll: false });
  const setStatus = (value: string) => update({ status: value });
  const setBrand = (value: string) => update({ brand: value });
  const setBody = (value: string) => update({ body: value });
  const setBudget = (value: string) => update({ budget: value });
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<(typeof cars)[number] | null>(null);
  const shown = cars.filter(
    (c) =>
      (status === "Усі автомобілі" || c.status === status) &&
      (brand === "Усі марки" || c.name.startsWith(brand)) &&
      (body === "Будь-який кузов" || c.type === body) &&
      (budget === "Будь-який бюджет" || c.price <= 30000),
  );
  return (
    <section id="catalog" className={"catalog-section " + (full ? "full-catalog" : "")}>
      <div className="section-label">
        <span /> ОБИРАЙ СВІЙ НАСТУПНИЙ КРОК <span className="section-code">[ 01 — КАТАЛОГ ]</span>
      </div>
      <div className="section-heading">
        <h2>
          Не просто авто.
          <br />
          <span>Твоє наступне.</span>
        </h2>
        <p>
          Вже в Україні або на шляху до тебе.
          <br />
          Перевірені. З прозорою історією. Без сюрпризів.
        </p>
      </div>
      <div className="catalog-toolbar">
        <div className="catalog-tabs">
          {["Усі автомобілі", "У наявності", "У дорозі"].map((s) => (
            <button key={s} className={status === s ? "active" : ""} onClick={() => setStatus(s)}>
              {s} <small>{s === "У дорозі" ? "01" : s === "У наявності" ? "02" : "03"}</small>
            </button>
          ))}
        </div>
        <Link to="/catalog" className="text-link">
          Весь каталог <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="filter-row">
        <Picker
          label="Марка"
          value={brand}
          onChange={setBrand}
          values={["Усі марки", "BMW", "Audi", "Tesla"]}
        />
        <Picker
          label="Тип кузова"
          value={body}
          onChange={setBody}
          values={["Будь-який кузов", "Купе", "Седан", "Кросовер"]}
        />
        <Picker
          label="Бюджет"
          value={budget}
          onChange={setBudget}
          values={["Будь-який бюджет", "До $30 000"]}
        />
        <button
          className="reset-filters"
          onClick={() => {
            navigate({ to: full ? "/catalog" : "/", search: {}, resetScroll: false });
          }}
        >
          <SlidersHorizontal size={16} />
          Скинути фільтри
        </button>
      </div>
      <div className="car-grid">
        {shown.map((c) => (
          <article className="car-card" key={c.id}>
            <div className="car-photo">
              <img src={c.image} alt={c.name} loading="lazy" />
              <span className={"status-badge " + (c.status === "У дорозі" ? "transit" : "")}>
                <span />
                {c.status}
              </span>
              <button
                className={"save-car " + (saved.includes(c.id) ? "saved" : "")}
                aria-label={`Зберегти ${c.name}`}
                aria-pressed={saved.includes(c.id)}
                onClick={() =>
                  setSaved((s) => (s.includes(c.id) ? s.filter((id) => id !== c.id) : [...s, c.id]))
                }
              >
                <Heart size={17} />
              </button>
              <span className="photo-number">
                {c.year} / {c.type}
              </span>
            </div>
            <div className="car-info">
              <div className="verified">
                <ShieldCheck size={12} /> ПЕРЕВІРЕНО LUVE
              </div>
              <h3>{c.name}</h3>
              <div className="car-specs">
                <span>
                  <Gauge size={14} />
                  {c.miles}
                </span>
                <span>
                  <Fuel size={14} />
                  {c.engine}
                </span>
              </div>
              <div className="car-bottom">
                <div>
                  <small>Ціна під ключ</small>
                  <strong>${c.price.toLocaleString("en-US")}</strong>
                </div>
                <button aria-label={`Детальніше ${c.name}`} onClick={() => setSelected(c)}>
                  <ArrowUpRight size={23} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && (
        <div className="empty-state">
          За цими фільтрами авто немає. Спробуй інший бюджет або марку.
        </div>
      )}
      <p className="sample-note">Демонстраційні лоти. Ціни та наявність наведені для концепту.</p>
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          {selected && (
            <>
              <DialogTitle>{selected.name}</DialogTitle>
              <DialogDescription>
                {selected.year} • {selected.miles} • {selected.engine}. Демонстраційний автомобіль,
                не реальна пропозиція.
              </DialogDescription>
              <img className="detail-photo" src={selected.image} alt={selected.name} />
              <div className="detail-price">
                ${selected.price.toLocaleString("en-US")} <span>під ключ</span>
              </div>
              <p className="muted-copy">
                <Check size={16} /> Перевірка історії, доставка та оформлення — в одному місці.
              </p>
              <Link className="primary-button" to="/garage" onClick={() => setSelected(null)}>
                Забронювати в LUVE Гараж <ArrowUpRight size={18} />
              </Link>
              <a className="outline-button" href="/#calculator" onClick={() => setSelected(null)}>
                Розрахувати доставку
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
