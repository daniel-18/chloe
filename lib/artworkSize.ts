import type { Dict } from "./i18n";

export function artworkSize(medium: string, dict: Dict) {
  if (medium === "Illustrations" || medium === "Autocollants") {
    return dict.artworkSizes[medium];
  }
}
