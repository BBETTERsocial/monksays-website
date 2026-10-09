import { ServicePage } from "@/components/ServicePage";
import { powderContent } from "@/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: powderContent.metaTitle,
  description: powderContent.metaDescription,
  path: powderContent.href,
  ogImage: "/images/powder-natural.jpg",
});

export default function PowderPage() {
  return <ServicePage content={powderContent} />;
}
