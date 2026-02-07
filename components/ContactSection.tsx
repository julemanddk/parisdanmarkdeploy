type Props = {
  title: string;
  description: string;
  email: string;
  phone: string;
};

export default function ContactSection({
  title,
  description,
  email,
  phone,
}: Props) {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold mb-4">{title}</h2>
        <p className="mb-6">{description}</p>

        <p>Email: <a href={`mailto:${email}`} className="underline">{email}</a></p>
        <p>Phone: {phone}</p>
      </div>
    </section>
  );
}
