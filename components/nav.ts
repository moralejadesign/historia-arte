import type { MouseEvent } from "react";

export const pathFor = (id: string | null) => (id ? `/corriente/${id}` : "/");

export const artistPath = (slug: string) => `/artista/${slug}`;

/** Clic en un enlace interno: navega sin recargar, salvo ⌘/Ctrl+clic, que es del navegador. */
export function go(e: MouseEvent, id: string, onGo: (id: string) => void) {
  if (e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  onGo(id);
}
