import Header from "@/components/gravity-components/Header";
import HeroSection from "@/components/gravity-components/landing-page/HeroSection";
import PrinciplesSection from "@/components/gravity-components/landing-page/PrinciplesSection";
import ClosingSection from "@/components/gravity-components/landing-page/ClosingSection";

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PrinciplesSection />
        <ClosingSection />
      </main>
    </>
  );
}
