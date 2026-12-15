"use client";

import type { MediumFilter } from "@/hooks/useArtworkFilter";
import type { SortKey } from "@/types/artwork";
import { useDict } from "@/components/DictProvider";

interface FilterSidebarProps {
  mediums: MediumFilter[];
  activeMedium: MediumFilter;
  onMedium: (m: MediumFilter) => void;
  sort: SortKey;
  onSort: (s: SortKey) => void;
}

export function FilterSidebar({ mediums, activeMedium, onMedium, sort, onSort }: FilterSidebarProps) {
  const dict = useDict();

  const sortOptions: { value: SortKey; label: string }[] = [
    { value: "newest",     label: dict.filter.sortNewest },
    { value: "price-asc",  label: dict.filter.sortPriceAsc },
    { value: "price-desc", label: dict.filter.sortPriceDesc },
    { value: "artist",     label: dict.filter.sortArtist },
  ];

  return (
    <aside className="dg-sidebar">
      <div className="dg-filter-group">
        <span className="dg-filter-heading">{dict.filter.medium}</span>
        {mediums.map((m) => (
          <button
            key={m}
            className={`dg-filter-opt${activeMedium === m ? " active" : ""}`}
            onClick={() => onMedium(m)}
          >
            {m === "All" ? dict.filter.all : dict.categories[m]}
          </button>
        ))}
      </div>

      <div className="dg-filter-group">
        <span className="dg-filter-heading">{dict.filter.sortBy}</span>
        <select
          className="dg-sort-select"
          aria-label={dict.filter.sortBy}
          value={sort}
          onChange={(e) => onSort(e.target.value as SortKey)}
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </aside>
  );
}
