import { homeOG, OG_SIZE } from "@/lib/og";
import { LAYOUT } from "@/lib/timeline";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Historia del arte: línea de tiempo interactiva";

const PICKS = ["prehistorico", "egipcio", "gotico", "renacimiento", "barroco", "impresionismo", "cubismo", "abstraccion", "surrealismo", "pop_art", "exp_abstracto", "contemporaneo"];

export default function Image() {
  return homeOG(PICKS.map((id) => LAYOUT.byId[id]));
}
