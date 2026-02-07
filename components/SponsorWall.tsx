import Image from "next/image";
import fs from "fs/promises";
import path from "path";

async function getSponsorImages() {
  const sponsorsDir = path.join(process.cwd(), "public/sponsors");
  const files = await fs.readdir(sponsorsDir);

  return files.filter((file) =>
    /\.(png|jpe?g|svg|webp)$/i.test(file)
  );
}

export default async function SponsorWall() {
  const images = await getSponsorImages();

  if (images.length === 0) return null;

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-center mb-10">
          Løbets sponsorer
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center">
          {images.map((img) => (
            <div
              key={img}
              className="relative h-24 flex items-center justify-center"
            >
              <Image
                src={`/sponsors/${img}`}
                alt={`Sponsor ${img}`}
                fill
                className="object-contain"
                sizes="200px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
