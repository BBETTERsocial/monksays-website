import { ServicePage } from "@/components/ServicePage";
import { softgelContent } from "@/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: softgelContent.metaTitle,
  description: softgelContent.metaDescription,
  path: softgelContent.href,
  ogImage: "/images/softgel-natural.jpg",
});

export default function SoftgelPage() {
  return <ServicePage content={softgelContent} />;
}
