"use client";
import { useEffect, useState } from "react";
import type { TickerItem } from "./ticker-types";

/** Start with the SSR seed, then poll /api/ticker for live quotes (refreshes every 60s while the page is open). */
export function useLiveTicker(initial: TickerItem[]): TickerItem[] {
  const [items, setItems] = useState<TickerItem[]>(initial);
  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/ticker")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (alive && d && Array.isArray(d.items) && d.items.length) setItems(d.items);
        })
        .catch(() => {});
    load();
    const id = setInterval(load, 60000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);
  return items;
}
