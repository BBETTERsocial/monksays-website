import { hardGelContent } from "./hard-gel";
import { oilContent } from "./oil";
import { powderContent } from "./powder";
import { softgelContent } from "./softgel";
import type { ServiceContent } from "./shared";

export const services: ServiceContent[] = [
  softgelContent,
  hardGelContent,
  powderContent,
  oilContent,
];

export function getServiceBySlug(slug: string): ServiceContent | undefined {
  return services.find((s) => s.slug === slug);
}

export { hardGelContent, oilContent, powderContent, softgelContent };
export * from "./shared";
