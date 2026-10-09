import { ServicePage } from "@/components/ServicePage";
import { oilContent } from "@/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: oilContent.metaTitle,
  description: oilContent.metaDescription,
  path: oilContent.href,
  ogImage: "/images/oil-natural.jpg",
});

export default function OilPage() {
  return <ServicePage content={oilContent} />;
}
