import Image from "next/image";
import { Stage } from "@/data/route";

type Props = {
  stage: Stage;
  index: number;
};

export default function StageSection({ stage, index }: Props) {
  const isEven = index % 2 === 0;

  return (
    <section
      className={`py-12 ${
        isEven ? "bg-gray-100" : "bg-gray-800 text-white"
      }`}
    >
      <div
        className={`max-w-5xl mx-auto px-6 grid gap-8 items-center ${
          isEven ? "md:grid-cols-[1fr_1.2fr]" : "md:grid-cols-[1.2fr_1fr]"
        }`}
      >
        {/* Image */}
        <div className={isEven ? "" : "md:order-2"}>
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image
              src={stage.image}
              alt={stage.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Text */}
        <div>
          <h3 className="text-2xl font-semibold mb-4">
            {stage.title}
          </h3>
          <p className="leading-relaxed">
            {stage.description}
          </p>
        </div>
      </div>
    </section>
  );
}
