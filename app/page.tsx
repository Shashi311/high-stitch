import HeaderHero from "./components/landing/HeaderHero";
import BespokeOverview from "./components/landing/BespokeOverview";
import BehindTheSeams from "./components/landing/BehindTheSeams";
import LetsConnect from "./components/landing/LetsConnect";

export default function Home() {
  return (
    <main className="overflow-x-hidden min-w-0">
      <HeaderHero />
      <BespokeOverview />
      <BehindTheSeams />
      <LetsConnect />
    </main>
  );
}
