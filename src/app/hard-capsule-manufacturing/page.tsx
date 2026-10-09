import { ServicePage } from "@/components/ServicePage";
import { hardGelContent } from "@/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: hardGelContent.metaTitle,
  description: hardGelContent.metaDescription,
  path: hardGelContent.href,
  ogImage: "/images/hardcap-natural.jpg",
});

export default function HardGelPage() {
  return <ServicePage content={hardGelContent} />;
}
