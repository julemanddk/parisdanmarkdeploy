import { foreningContent } from "@/data/foreningen";
import PageIntro from "@/components/PageIntro";
import JoinRaceSection from "@/components/JoinRaceSection";
import SponsorSection from "@/components/SponsorSection";
import ContactSection from "@/components/ContactSection";

export default function JoinPage() {
  const { intro, joinRace, sponsor, contact } = foreningContent;

  return (
    <>
      <PageIntro {...intro} />
      <JoinRaceSection {...joinRace} />
      <SponsorSection {...sponsor} />
      <ContactSection {...contact} />
    </>
  );
}
