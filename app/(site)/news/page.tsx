import type { Metadata } from "next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { NewsStrip } from "../components/NewsStrip";

export const metadata: Metadata = {
  title: "News",
  description:
    "News from CRS Insurance Brokers in Lutterworth: new starters and exam passes, client reviews, and the local clubs and construction charities we support.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <main id="main-content" className="relative">
      <Nav />

      <NewsStrip />

      <Footer />
    </main>
  );
}
