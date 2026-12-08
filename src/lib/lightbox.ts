import { createSignal } from "solid-js";
import type { Figure } from "../data/course";

type LightboxItem = Pick<Figure, "name" | "title" | "note">;

const [current, setCurrent] = createSignal<LightboxItem | null>(null);

export const lightbox = current;
export const openLightbox = (item: LightboxItem) => setCurrent(item);
export const closeLightbox = () => setCurrent(null);
