import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  inverted?: boolean;
  href?: string;
  onClick?: () => void;
};

export default function BrandLogo({ inverted = false, href = "/", onClick }: BrandLogoProps) {
  return (
    <Link className={`brand${inverted ? " brand-inverted" : ""}`} href={href} onClick={onClick}>
      <Image className="brand-mark-img" src="/brand/generated-logo.webp" alt="" width={36} height={36} />
      <span className="brand-word">
        Book<span>-Radar</span>
      </span>
    </Link>
  );
}
