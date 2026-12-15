import type { Dict } from "@/lib/i18n";

export type Medium = keyof Dict["categories"];

export interface ArtCard {
  img?: string;
  price?: number;
  title?: string;
  artist?: string;
}

export interface CollectionData {
  id: string;
  medium: Medium;
  accent: string;
  video: string | null;
  poster: string | null;
  cards: ArtCard[];
  workCount?: number;
}

export interface CollectionNode {
  outer?: HTMLDivElement;
  main?: HTMLDivElement;
  title?: HTMLHeadingElement;
  track?: HTMLDivElement;
  wrap?: HTMLDivElement;
  maxX?: number;
  top?: number;
}

export type NodeKey = keyof Omit<CollectionNode, "maxX" | "top">;
