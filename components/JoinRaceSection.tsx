type Props = {
  title: string;
  description: string;
  steps: string[];
  ctaText: string;
  ctaLink: string;
};

export default function JoinRaceSection({
  title,
  description,
  steps,
  ctaText,
  ctaLink,
}: Props) {
  return (
    <section className="py-14 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-4">{title}</h2>
        <p className="mb-6">{description}</p>

      </div>
    </section>
  );
}
