import Image from "next/image";

export default function LogoHero() {
  return (
    <div className="flex justify-center mb-8">
      <Image
        src="/images/logo/logo.jpg"
        alt="Race Logo"
        width={300}
        height={300}
        priority
      />
    </div>
  );
}
