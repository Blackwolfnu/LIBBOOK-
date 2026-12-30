import Image from "next/image";

type EmptyStateProps = {
  title: string;
  text: string;
};

export default function EmptyState({ title, text }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <Image src="/brand/empty.svg" alt="" width={112} height={112} unoptimized />
      <strong>{title}</strong>
      <p className="muted">{text}</p>
    </div>
  );
}
