import type { ArtworkProduct } from "@/types/artwork";
import { AUTOCOLLANTS, BANDE_DESSINEE, ILLUSTRATIONS, PIXEL_ART } from "./collections";

export const ARTWORK_CATALOG: ArtworkProduct[] = [
  { id: "aw-01", ...ILLUSTRATIONS[0], medium: "Illustrations",    collection: "Nocturnes", edition: "Original",  year: 2024, inStock: true  },
  { id: "aw-02", ...ILLUSTRATIONS[1], medium: "Illustrations", collection: "Nocturnes", edition: "2 / 10",   year: 2024, inStock: true  },
  { id: "aw-03", ...AUTOCOLLANTS[0], medium: "Autocollants",    collection: "Nocturnes", price: 950,  edition: "Original",  year: 2024, inStock: true  },
  { id: "aw-04", ...AUTOCOLLANTS[1], medium: "Autocollants",      collection: "Nocturnes", price: 780,  edition: "Original",  year: 2023, inStock: true  },
  { id: "aw-05", ...AUTOCOLLANTS[2], medium: "Autocollants",    collection: "Nocturnes", price: 1450, edition: "Original",  year: 2024, inStock: false },
  { id: "aw-06", ...BANDE_DESSINEE, collection: "Nocturnes", edition: "5 / 10",   year: 2024, inStock: true  },
  { id: "aw-07", ...ILLUSTRATIONS[2], medium: "Illustrations",     collection: "Nocturnes", edition: "Original",  year: 2024, inStock: true  },
  { id: "aw-08", ...ILLUSTRATIONS[3], medium: "Illustrations",    collection: "Nocturnes", edition: "Original",  year: 2023, inStock: true  },
  { id: "aw-09", ...ILLUSTRATIONS[4], medium: "Illustrations", collection: "Nocturnes", edition: "3 / 25",   year: 2024, inStock: true  },
  { id: "aw-10", ...PIXEL_ART[0], medium: "Pixel Art", collection: "Nocturnes", edition: "7 / 25",   year: 2024, inStock: true  },
  { id: "aw-11", ...PIXEL_ART[1], medium: "Pixel Art", collection: "Nocturnes", edition: "4 / 25",   year: 2023, inStock: true  },
  { id: "aw-12", ...PIXEL_ART[2], medium: "Pixel Art", collection: "Nocturnes", edition: "1 / 25",   year: 2024, inStock: true  },
];
