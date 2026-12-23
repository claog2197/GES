import { Navbar } from "@/components/Navbar";
import { HeroGlobe3D } from "@/components/HeroGlobe3D";
import { AboutSection } from "@/components/AboutSection";
import { WhyAttendStack } from "@/components/WhyAttendStack";
import { CompetitionsPressing } from "@/components/CompetitionsPressing";
import { SpeakersCarousel3D } from "@/components/SpeakersCarousel3D";
import { EventsHighlights } from "@/components/EventsHighlights";
import { TestimonialsUnified } from "@/components/TestimonialsUnified";
import { FooterECell } from "@/components/FooterECell";
import { ScrollRevealBand } from "@/components/ScrollRevealBand";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[var(--bg-primary)]">
      <Navbar />
      <HeroGlobe3D />
      <ScrollRevealBand>
        <AboutSection />
      </ScrollRevealBand>
      <WhyAttendStack />
      <ScrollRevealBand>
        <CompetitionsPressing />
      </ScrollRevealBand>
      <ScrollRevealBand>
        <SpeakersCarousel3D />
      </ScrollRevealBand>
      <ScrollRevealBand>
        <EventsHighlights />
      </ScrollRevealBand>
      <ScrollRevealBand>
        <TestimonialsUnified />
      </ScrollRevealBand>
      <FooterECell topBg="alt" />
    </main>
  );
}
