import { catalogSearch } from "@/lib/catalog-search";
import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer, Catalog } from "@/components/luve";
export const Route = createFileRoute("/catalog")({
  validateSearch: catalogSearch,
  head: () => ({
    meta: [
      { title: "Автомобілі — LUBE AVTO" },
      {
        name: "description",
        content:
          "Обирай автомобіль у наявності або в дорозі. Каталог LUBE AVTO з прозорими цінами під ключ.",
      },
      { property: "og:title", content: "Автомобілі — LUBE AVTO" },
      { property: "og:description", content: "Твоє наступне авто. Перевірені автомобілі зі США." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <>
      <Header />
      <main>
        <Catalog full />
      </main>
      <Footer />
    </>
  ),
});
