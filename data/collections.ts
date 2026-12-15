import { CATEGORY_PRICES } from "@/lib/prices";
import type { ArtCard, CollectionData, Medium } from "@/types/gallery";
import { IMG, HERO_VIDEO, HERO_POSTER } from "./images";

export interface NewArtworkItem {
  img: string;
  title: string;
  artist: string;
  medium: Medium;
}

export const ILLUSTRATIONS = [
  "Dystopie",
  "Tradition",
  "Dessin femme sur la croix : Rituel",
  "Schizoïdie",
  "Constellation",
  "Alter Ego",
  "Égrégore",
  "Transaction",
  "Magie Noire",
].map((title, index) => ({
  price: CATEGORY_PRICES["Illustrations"],
  img: `/illustrations/${index + 1}.jpg`,
  title,
  artist: "Chloe-la machine creative",
}));

export const AUTOCOLLANTS = [
  "Égrégore",
  "Schizoïdie",
  "Rituel",
  "Constellation",
  "Transaction",
  "Alter Ego",
  "Magie Noire",
  "Dystopie",
].map((title, index) => ({
  img: `/autocollants/${index + 1}.jpg`,
  title,
  artist: "Chloe-la machine creative",
}));

export const BANDE_DESSINEE = {
  price: CATEGORY_PRICES["Bande dessinée"],
  img: "/bande-dessinee/1.jpg",
  title: "Poubelle à pisse",
  artist: "Chloe-la machine creative",
  medium: "Bande dessinée" as const,
};

const ZINES = [1, 2].map((number) => ({
  img: `/zines/${number}.jpg`,
  title: "Mini Zine pour ta date sans lendemain",
  artist: "Chloe-la machine creative",
}));

export const PIXEL_ART = [
  "Kit d'aimants internet/ internet magnets.",
  "Kit d'aimants among us/ among us magnets",
  "Kit d'aimants pokemon 2e gen/ 2nd gen pokemon magnets",
  "Kit d'aimant FNAF/ FNAF magnets",
  "kit gorillaz",
  "Kit de sous-verre Sharingan",
].map((title, index) => ({
  price: CATEGORY_PRICES["Pixel Art"],
  img: `/pixel-art/${index + 1}.jpg`,
  title,
  artist: "Chloe-la machine creative",
}));

export const NEW_ARTWORKS: NewArtworkItem[] = [
  { ...ILLUSTRATIONS[0], medium: "Illustrations" },
  { ...AUTOCOLLANTS[0], medium: "Autocollants" },
  { ...PIXEL_ART[0], medium: "Pixel Art" },
  BANDE_DESSINEE,
  { ...ZINES[0], medium: "Zines" },
  { img: IMG.bar,     title: "Last Call",         artist: "Nora West",      medium: "Vetements" },
];

export const COLLECTIONS: CollectionData[] = [
  {
    id: "Illustrations",
    medium: "Illustrations",
    accent: "#ff6a00",
    video: HERO_VIDEO,
    poster: HERO_POSTER,
    cards: ILLUSTRATIONS,
  },
  {
    id: "Autocollants", medium: "Autocollants", accent: "#ff8a1f",
    video: null, poster: null,
    cards: AUTOCOLLANTS,
  },
  {
    id: "Pixel Art", medium: "Pixel Art", accent: "#ef6c1a",
    video: null, poster: null,
    cards: PIXEL_ART,
  },
  {
    id: "Bande dessinée", medium: "Bande dessinée", accent: "#ff9d3c",
    video: "/bande-dessinee/2.mp4", poster: BANDE_DESSINEE.img,
    cards: [BANDE_DESSINEE],
  },
  {
    id: "Zines", medium: "Zines", accent: "#e85d04",
    workCount: 1,
    video: null, poster: null,
    cards: ZINES,
  },
  {
    id: "Vetements", medium: "Vetements", accent: "#fb8500",
    video: null, poster: null,
    cards: [{}, {}, {}, {}, {}],
  },
];

export const WELCOME_CARDS: ArtCard[] = [
  { img: IMG.garden,  title: "Tree of Vigils", artist: "Chloe-la machine creative" },
  { img: IMG.eyemoon, title: "Eclipse",         artist: "Chloe-la machine creative" },
  { img: IMG.youth,   title: "Sun Chase",       artist: "Chloe-la machine creative" },
  { img: IMG.orbfig,  title: "Among Saints",    artist: "Chloe-la machine creative" },
  { img: IMG.backfig, title: "The Turning",     artist: "Chloe-la machine creative" },
];



