import { Header } from "./Header";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { Cases } from "./Cases";
import { Contact } from "./Contact";

export function LightSite() {
  return (
    <div style={{ background: "var(--bone)" }}>
      <Header />
      <span id="top" />
      <Hero />
      <Services />
      <Cases />
      <Contact />
    </div>
  );
}
