import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/gaditas/home-page";

const TITLE = "Equipe Gaditas - CT de Elite";
const DESCRIPTION = "Muay Thai, Luta Livre e MMA no Rio de Janeiro. Equipe Gaditas em Campo Grande, Bangu e Seropédica. Agende sua aula experimental grátis.";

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
  component: HomePage,
});
