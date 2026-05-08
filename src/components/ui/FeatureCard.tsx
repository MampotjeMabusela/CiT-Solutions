import { LucideIcon } from "lucide-react";
import { IconChip } from "@/components/ui/IconChip";

type FeatureCardProps = {
  title: string;
  icon: LucideIcon;
  description?: string;
};

export function FeatureCard({ title, icon: Icon, description }: FeatureCardProps) {
  return (
    <article className="glass-card luxury-panel rounded-2xl p-6 shadow-xl">
      <div className="mb-4 icon-orb">
        <IconChip icon={Icon} size="lg" />
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      {description ? <p className="mt-2 text-sm text-text-secondary">{description}</p> : null}
    </article>
  );
}
