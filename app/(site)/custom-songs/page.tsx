import type { Metadata } from "next";
import { davidPage } from "@/lib/seo";
import { serviceBySlug } from "@/lib/services";
import { ServicePage } from "../ServicePage";

const service = serviceBySlug("custom-songs");

export const metadata: Metadata = davidPage({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/custom-songs",
});

export default function Page() {
  return <ServicePage service={service} />;
}
