import { createFileRoute } from "@tanstack/react-router";

const TITLE = "FerroStock — Gestão de Stock";
const DESCRIPTION =
  "FerroStock: catálogo de produtos, entradas e saídas, alertas de stock baixo e histórico de movimentos para lojas de ferragens.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The original FerroStock app is a self-contained page kept in public/ferrostock.html.
function Index() {
  return (
    <iframe
      src="/ferrostock.html"
      title="FerroStock"
      className="fixed inset-0 block h-dvh w-full border-0"
    />
  );
}
