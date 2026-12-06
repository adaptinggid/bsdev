"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

export type MapPoint = { slug: string; name: string; country: string; lat: number; lng: number };

type Props = { points: MapPoint[]; selectedSlug: string | null; onSelect: (slug: string) => void; styleUrl: string };

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** MapLibre map. Markers are real <button>s, so they are keyboard accessible. The directory next to it carries the same information. */
export default function NetworkMap({ points, selectedSlug, onSelect, styleUrl }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const markers = useRef<Map<string, { marker: Marker; el: HTMLButtonElement }>>(new Map());
  const select = useRef(onSelect);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    select.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    let cancelled = false;
    const created = markers.current;
    (async () => {
      try {
        const maplibre = await import("maplibre-gl");
        maplibre.setWorkerUrl("/maplibre-gl-worker.mjs"); // served from /public (see scripts/copy-maplibre-worker.mjs)
        if (cancelled || !container.current) return;
        const m = new maplibre.Map({ container: container.current, style: styleUrl, center: [20, 2], zoom: 2.4, minZoom: 1.2, attributionControl: { compact: true } });
        map.current = m;
        m.addControl(new maplibre.NavigationControl({ showCompass: false }), "top-right");
        points.forEach((p) => {
          const el = document.createElement("button");
          el.type = "button";
          el.className = "bsd-marker";
          el.setAttribute("aria-label", `${p.name}, ${p.country}`);
          el.addEventListener("click", () => select.current(p.slug));
          const marker = new maplibre.Marker({ element: el }).setLngLat([p.lng, p.lat]).addTo(m);
          created.set(p.slug, { marker, el });
        });
        if (points.length > 1) {
          const b = new maplibre.LngLatBounds();
          points.forEach((p) => b.extend([p.lng, p.lat]));
          m.fitBounds(b, { padding: 60, maxZoom: 6, duration: 0 });
        } else if (points.length === 1) {
          m.jumpTo({ center: [points[0].lng, points[0].lat], zoom: 5 });
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      created.forEach(({ marker }) => marker.remove());
      created.clear();
      map.current?.remove();
      map.current = null;
    };
  }, [points, styleUrl]);

  useEffect(() => {
    markers.current.forEach(({ el }, slug) => el.setAttribute("data-selected", String(slug === selectedSlug)));
    const p = points.find((x) => x.slug === selectedSlug);
    if (p && map.current) {
      if (reducedMotion()) map.current.jumpTo({ center: [p.lng, p.lat] });
      else map.current.flyTo({ center: [p.lng, p.lat], zoom: Math.max(map.current.getZoom(), 4), duration: 700 });
    }
  }, [selectedSlug, points]);

  if (failed) {
    return (
      <div className="grid h-full min-h-80 place-items-center rounded-[var(--radius-card)] border border-border bg-surface-muted p-6 text-center text-sm text-muted-foreground">
        The map could not be loaded in this browser. Use the directory beside it to browse every community.
      </div>
    );
  }
  return <div ref={container} className="h-full min-h-80 w-full overflow-hidden rounded-[var(--radius-card)] border border-border" role="region" aria-label="Map of student developer communities. The directory lists the same communities." />;
}
