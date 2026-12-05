import type { Metadata } from "next";
import { davidPage } from "@/lib/seo";
import { serviceBySlug } from "@/lib/services";
import { ServicePage } from "../ServicePage";

const service = serviceBySlug("prelude-to-success");

export const metadata: Metadata = davidPage({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/prelude-to-success",
});

export default function Page() {
  return <ServicePage service={service} />;
}
