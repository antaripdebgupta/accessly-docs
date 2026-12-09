import type { Metadata } from "next";
import { routeMetadata } from "@/lib/seo";
import { BeforeAfterView } from "./BeforeAfterView";

export const metadata: Metadata = routeMetadata("/test/before-after");

export default function BeforeAfterFocusPage() {
  return <BeforeAfterView />;
}
