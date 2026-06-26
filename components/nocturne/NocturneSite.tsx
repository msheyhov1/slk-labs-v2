import { Header } from "./Header";
import { Hero } from "./Hero";
import { Marquee } from "./Marquee";
import { Manifesto } from "./Manifesto";
import { Craft } from "./Craft";
import { Work } from "./Work";
import { Contact } from "./Contact";
import { Grain } from "@/components/ui/Grain";

export function NocturneSite() {
  return (
    <div style={{ position: "relative", background: "var(--noc-bg)", overflowX: "hidden" }}>
      <Header />
      <span id="top" />
      <Hero />
      <Marquee />
      <Manifesto />
      <Craft />
      <Work />
      <Contact />
      <Grain />
    </div>
  );
}
