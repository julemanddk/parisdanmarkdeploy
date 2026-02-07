type Props = {
  title: string;
  description: string;
};

export default function PageIntro({ title, description }: Props) {
  return (
    <section className="text-center py-16 max-w-3xl mx-auto px-6">
      <h1 className="text-4xl font-bold mb-6">{title}</h1>
      <p className="text-lg">{description}</p>
    </section>
  );
}
