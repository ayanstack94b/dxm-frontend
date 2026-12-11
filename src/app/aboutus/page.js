import AboutHero from "../compo/aboutus/AboutHero";
import AboutStats from "../compo/aboutus/AboutStats";
import AboutStory from "../compo/aboutus/AboutStory";
import AboutMissionVision from "../compo/aboutus/AboutMissionVision";
import AboutServices from "../compo/aboutus/AboutServices";
import AboutReach from "../compo/aboutus/AboutReach";
import AboutJourney from "../compo/aboutus/AboutJourney";
import AboutNetwork from "../compo/aboutus/AboutNetwork";
import AboutCTA from "../compo/aboutus/AboutCTA";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* Company Identity */}
      <AboutHero />

      {/* Company Statistics */}
      <AboutStats />

      {/* Our Story */}
      <AboutStory />

      {/* Mission & Vision */}
      <AboutMissionVision />

      {/* What We Do */}
      <AboutServices />

      {/* Geographic Reach */}
      <AboutReach />

      {/* Company Journey */}
      <AboutJourney />

      {/* Artists & Collaborators */}
      <AboutNetwork />

      {/* Closing CTA */}
      <AboutCTA />
    </main>
  );
}
