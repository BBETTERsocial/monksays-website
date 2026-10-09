import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  HardCapsuleIcon,
  OilIcon,
  PowderIcon,
  SoftgelIcon,
} from "@/components/ServiceIcons";

const iconMap = {
  softgel: SoftgelIcon,
  "hard-gel": HardCapsuleIcon,
  powder: PowderIcon,
  oil: OilIcon,
} as const;

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  iconKey: keyof typeof iconMap;
  index?: number;
};

export function ServiceCard({
  title,
  description,
  href,
  iconKey,
  index,
}: ServiceCardProps) {
  const Icon = iconMap[iconKey];

  return (
    <Link href={href} className="card group p-6 md:p-7">
      <span className="flex items-start justify-between gap-4">
        <span className="card-icon">
          <Icon className="h-5 w-5" />
        </span>
        {typeof index === "number" ? (
          <span className="marker-num text-muted/70 text-xs" aria-hidden>
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}
      </span>

      <h3 className="heading-sub mt-6 text-[1.1875rem]">{title}</h3>
      <p className="text-muted mt-3 flex-1 text-[0.9375rem] leading-relaxed">
        {description}
      </p>

      <span className="font-display text-forest mt-7 inline-flex items-center gap-1.5 text-sm font-semibold">
        View details
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}
