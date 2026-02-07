import Image from "next/image";
import { galleryByYear } from "@/data/gallery";

export default function GalleryPage() {
  return (
    <div className="space-y-12">
      <h1 className="text-3xl font-bold">Galleri for cykelløbet</h1>

      {galleryByYear.map((yearBlock) => (
        <section key={yearBlock.year}>
          <h2 className="text-2xl font-semibold mb-4">
            {yearBlock.year}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {yearBlock.images.map((img, index) => (
                <div className="relative w-full aspect-[3/2] overflow-hidden rounded">
                    <Image
                        key={index}
                        src={img.src}
                        alt={img.alt}
                        fill
                         sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover rounded"
                    />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
