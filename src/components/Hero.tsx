import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">SCAN. FIND. READ.</p>
        <h1>
          Find a library.
          <br />
          <span>Lock in a seat or a title.</span>
        </h1>
        <p className="hero-text">
          Book-Radar scans libraries in Tirupati and Chittoor so you can check seats, track books,
          and keep your booking history in one place.
        </p>
        <a className="primary-btn" href="#libraries">
          Scan nearby libraries
        </a>
      </div>
      <div className="hero-art">
        <Image
          src="/brand/generated-hero.webp"
          alt="A library reading desk with a radar scan and location pins"
          width={1152}
          height={864}
          sizes="(max-width: 1100px) 100vw, 45vw"
          preload
        />
      </div>
    </section>
  );
}
