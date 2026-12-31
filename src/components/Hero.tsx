import Image from "next/image";
import { getI18n } from "@/lib/i18n/get-i18n";

export default async function Hero() {
  const { dict } = await getI18n();

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">{dict.hero.eyebrow}</p>
        <h1>
          {dict.hero.title}
          <br />
          <span>{dict.hero.titleAccent}</span>
        </h1>
        <p className="hero-text">{dict.hero.text}</p>
        <a className="primary-btn" href="#libraries">
          {dict.hero.cta}
        </a>
      </div>
      <div className="hero-art">
        <Image
          src="/brand/generated-hero.webp"
          alt={dict.hero.imageAlt}
          width={1152}
          height={864}
          sizes="(max-width: 1100px) 100vw, 45vw"
          preload
        />
      </div>
    </section>
  );
}
