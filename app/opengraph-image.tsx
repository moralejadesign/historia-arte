import { homeOG, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Historia del arte: línea de tiempo interactiva, con retratos de artistas en píxeles";

// Seis filas de cinco caras
const WALL = [
  "salvador-dali", "vincent-van-gogh", "pablo-picasso", "yayoi-kusama", "rembrandt",
  "andy-warhol", "henri-de-toulouse-lautrec", "diego-velazquez", "artemisia-gentileschi", "leonardo-da-vinci",
  "joseph-beuys", "claude-monet", "yoko-ono", "henri-matisse", "jean-michel-basquiat",
  "rafael", "piet-mondrian", "keith-haring", "frans-hals", "sonia-delaunay",
  "miguel-angel", "jan-van-eyck", "marina-abramovic", "vasili-kandinsky", "giotto",
  "doris-salcedo", "paul-cezanne", "kazimir-malevich", "berthe-morisot", "rene-magritte",
];

export default function Image() {
  return homeOG(WALL, "yoko-ono");
}
