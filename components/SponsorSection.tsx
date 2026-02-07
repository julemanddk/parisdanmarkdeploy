type Props = {
  title: string;
  description: string;
  benefits: string[];
  ctaText: string;
  ctaLink: string;
};

export default function SponsorSection({
  title,
  description,
  benefits,
  ctaText,
  ctaLink,
}: Props) {
  return (
    <section className="py-14">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-4">{title}</h2>
        <p className="mb-6">{description}</p>

        <ul className="list-disc list-inside space-y-2 mb-6">
          {benefits.map((benefit, index) => (
            <li key={index}>{benefit}</li>
          ))}
        </ul>

        <a
          href={ctaLink}
          className="inline-block border border-gray-900 px-6 py-3 rounded"
        >
          {ctaText}
        </a>
      </div>
    </section>
  );
}
