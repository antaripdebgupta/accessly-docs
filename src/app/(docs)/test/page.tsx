import type { Metadata } from "next";
import { routeMetadata } from "@/lib/seo";
import CompositionTestPlayground from "./CompositionTestPlayground";

export const metadata: Metadata = routeMetadata("/test");

export default function CompositionTestPage() {
  return <CompositionTestPlayground />;
}
