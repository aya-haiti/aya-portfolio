import { buildMetadata } from "@/lib/metadata";
import { HomeView } from "@/views/HomeView";

export const metadata = buildMetadata("en");

export default function Page() {
  return <HomeView lang="en" />;
}
