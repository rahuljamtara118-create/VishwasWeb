// Shared (non-server-only) ticker type so client components can import it.
export type TickerItem = { sym: string; price: string; chg: string; up: boolean };
