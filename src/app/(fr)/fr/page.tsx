import { buildMetadata } from "@/lib/metadata";
import { HomeView } from "@/views/HomeView";

export const metadata = buildMetadata("fr");

export default function Page() {
  return <HomeView lang="fr" />;
}
