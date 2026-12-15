"use client";

import { formatPrice } from "@/lib/prices";

import type { CollectionData } from "@/types/gallery";
import { BgVideo } from "./BgVideo";
import { Ico, Social, ICON_PATHS } from "./Icons";
import { useDict } from "@/components/DictProvider";
import { artworkSize } from "@/lib/artworkSize";

interface CollectionProps {
  collection: CollectionData;
  reduced: boolean | null;
  bindOuter: (el: HTMLDivElement | null) => void;
  bindMain: (el: HTMLDivElement | null) => void;
  bindTitle: (el: HTMLHeadingElement | null) => void;
  bindTrack: (el: HTMLDivElement | null) => void;
  bindWrap: (el: HTMLDivElement | null) => void;
  onArrow: (dir: number) => void;
}

export function Collection({
  collection: c,
  reduced,
  bindOuter,
  bindMain,
  bindTitle,
  bindTrack,
  bindWrap,
  onArrow,
}: CollectionProps) {
  const dict = useDict();
  const size = artworkSize(c.medium, dict);
  const arts = (c.cards ?? []).map((x) => ({ ...x }));
  const items: (typeof arts[0] & { accent?: boolean })[] = [...arts];
  items.splice(Math.min(2, items.length), 0, { accent: true });

  return (
    <div
      className="hsection"
      ref={bindOuter}
      style={{ "--accent": c.accent } as React.CSSProperties}
    >
      <div className="hsticky">

        <div className="hmain" ref={bindMain}>
          <h2 className="hbigtitle" ref={bindTitle}>{dict.categories[c.medium]}</h2>

          <div className="htrack-wrap md:mx-12" ref={bindWrap}>
            <div className="htrack" ref={bindTrack}>
              {items.map((item, i) => {
                if (item.accent) {
                  return (
                    <div className="hcard hcard-accent" key={"a" + i}>
                      <span className="ac-label">{dict.categories[c.medium]}</span>
                      <p className="ac-desc">{dict.collectionDescriptions[c.medium]}{size && <><br />{size}</>}</p>
                      <span className="ac-spacer" />
                      <button className="ac-btn">{dict.collection.viewSeries}</button>
                    </div>
                  );
                }
                if (!item.img) {
                  return (
                    <div className="hcard hcard-empty" key={i}>
                      <span className="hc-plus">+</span>
                      <span className="hc-ph">{dict.collection.awaitingArtwork}</span>
                    </div>
                  );
                }
                return (
                  <div className="hcard" key={i}>
                    <img src={item.img} alt={item.title ?? ""} draggable="false" />
                    <div className="hc-cap">
                      <span className="hc-t">{item.title}</span>
                      <span className="hc-a">{item.artist}{item.price !== undefined && ` · ${formatPrice(item.price, dict.lang.current.toLowerCase())}`}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hbottom">
            <div className="hbleft" />
            <div className="harrows">
              <button className="harrow" onClick={() => onArrow(-1)} aria-label={dict.collection.previous}>
                <Ico d={ICON_PATHS.ARROWL} size={18} />
              </button>
              <button className="harrow solid" onClick={() => onArrow(1)} aria-label={dict.collection.next}>
                <Ico d={ICON_PATHS.ARROW} size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
