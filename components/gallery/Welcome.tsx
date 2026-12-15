"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ILLUSTRATIONS } from "@/data/collections";
import { useDict } from "@/components/DictProvider";

export function Welcome() {
  const dict = useDict();
  const { lang } = useParams<{ lang: string }>();
  const print = ILLUSTRATIONS[0];

  return (
    <section className="print-room">
      <div className="print-intro">
        <h1>{dict.welcome.titleLine2}</h1>
        <p>{dict.welcome.subtitle}</p>
        <Link className="print-action" href={`/${lang}/discover`}>
          {dict.welcome.discoverGallery}
        </Link>
      </div>
      <figure className="featured-print">
        <Link href={`/${lang}/discover?medium=Illustrations`}>
          <img src={print.img} alt={print.title} fetchPriority="high" />
        </Link>
        <figcaption>
          <strong>{print.title}</strong>
          <span>{dict.artworkSizes.Illustrations}</span>
        </figcaption>
      </figure>
    </section>
  );
}
