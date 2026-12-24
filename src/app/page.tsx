import { Navbar } from "@/components/Navbar";
import GesHero from "@/components/GesHero";
import { AboutSection } from "@/components/AboutSection";
import { StatsSection } from "@/components/StatsSection";
import { InitiativesSection } from "@/components/InitiativesSection";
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
      <GesHero />
      <ScrollRevealBand seamless className="-mt-28 pt-12 relative z-20">
        <AboutSection />
      </ScrollRevealBand>
      <ScrollRevealBand>
        <StatsSection />
      </ScrollRevealBand>
      <ScrollRevealBand>
        <InitiativesSection />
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
      <FooterECell />
    </main>
  );
}
