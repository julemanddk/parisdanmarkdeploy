import LogoHero from "@/components/LogoHero";
import ImageSlider from "@/components/ImageSlider";
import { frontPageContent } from "@/data/frontpage";
import { galleryByYear } from "@/data/gallery";
import SponsorWall from "@/components/SponsorWall";

export default function HomePage() {
  const featuredYear = galleryByYear.find(
    (y) => y.year === frontPageContent.featuredGalleryYear
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* Logo */}
      <LogoHero />

      {/* Description */}
      <p className="text-center text-lg mb-10 whitespace-pre-line">
        {frontPageContent.description}
      </p>

      {/* Image Slider */}
      {featuredYear && (
        <ImageSlider images={featuredYear.images} />
      )}
      <SponsorWall />
    </div>
  );
}
