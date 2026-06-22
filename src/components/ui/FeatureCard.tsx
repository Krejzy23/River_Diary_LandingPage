import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  text: string;
};

function FeatureCard({ icon: Icon, title, text }: FeatureCardProps) {
  return (
    <article className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-mist text-river">
        <Icon size={24} strokeWidth={2.4} />
      </div>
      <h3 className="mt-5 text-xl font-black text-ink">{title}</h3>
      <p className="mt-3 leading-7 text-muted">{text}</p>
    </article>
  );
}

export default FeatureCard;
