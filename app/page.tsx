import Timeline from "@/components/Timeline";
import { getExtras } from "@/lib/extras";

export default function Home() {
  return <Timeline extras={getExtras()} />;
}
