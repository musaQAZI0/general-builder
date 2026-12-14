import Image from "next/image";

export default function BrandHeroImage({ priority = false }: { priority?: boolean }) {
  return (
      <Image
        src="/images/flint-london-extension.webp"
        alt="Contemporary home with expansive glazing, clean architectural lines and a landscaped garden"
        fill
        priority={priority}
        sizes="(min-width: 1024px) 54vw, 100vw"
        className="object-cover object-[center_55%]"
        quality={85}
      />
  );
}
