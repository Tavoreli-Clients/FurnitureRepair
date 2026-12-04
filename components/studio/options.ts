export const SHAPES = [
  { id: "2", label: "2-seater", seats: 2, chaise: null },
  { id: "3", label: "3-seater", seats: 3, chaise: null },
  { id: "4", label: "4-seater", seats: 4, chaise: null },
  { id: "L-left", label: "L-shape, chaise left", seats: 3, chaise: "left" },
  { id: "L-right", label: "L-shape, chaise right", seats: 3, chaise: "right" },
] as const;

export const UPHOLSTERY = [
  { id: "fabric", label: "Woven fabric", roughness: 0.95, sheen: 0.4, clearcoat: 0, weave: 1 },
  { id: "velvet", label: "Velvet", roughness: 0.75, sheen: 1, clearcoat: 0, weave: 0.25 },
  { id: "suede", label: "Suede-look", roughness: 0.9, sheen: 0.6, clearcoat: 0, weave: 0.15 },
  { id: "leather", label: "Leather-look", roughness: 0.42, sheen: 0, clearcoat: 0.25, weave: 0 },
] as const;

export const COLOURS = [
  { id: "charcoal", label: "Charcoal", hex: "#3b3b3d" },
  { id: "dove-grey", label: "Dove grey", hex: "#8e8c88" },
  { id: "ivory", label: "Ivory", hex: "#e6ddcc" },
  { id: "camel", label: "Camel", hex: "#a8784a" },
  { id: "chocolate", label: "Chocolate", hex: "#4e3326" },
  { id: "crimson", label: "Crimson", hex: "#8f1d24" },
  { id: "navy", label: "Navy", hex: "#1f3550" },
  { id: "emerald", label: "Emerald", hex: "#1f4d3a" },
  { id: "mustard", label: "Mustard", hex: "#b88a2a" },
  { id: "blush", label: "Blush", hex: "#c99b95" },
] as const;

export const LEGS = [
  { id: "walnut", label: "Walnut", hex: "#5b3a24", metal: false },
  { id: "mahogany", label: "Mahogany", hex: "#5a2418", metal: false },
  { id: "black", label: "Black metal", hex: "#1b1b1b", metal: true },
  { id: "brass", label: "Brass", hex: "#b08d4a", metal: true },
] as const;

export type Config = { shape: string; upholstery: string; colour: string; legs: string };
export const DEFAULT_CONFIG: Config = { shape: "3", upholstery: "fabric", colour: "dove-grey", legs: "walnut" };

export function parseConfig(sp: URLSearchParams): Config {
  const pick = <T extends readonly { id: string }[]>(list: T, v: string | null, d: string) => (list.some((x) => x.id === v) ? (v as string) : d);
  return {
    shape: pick(SHAPES, sp.get("shape"), DEFAULT_CONFIG.shape),
    upholstery: pick(UPHOLSTERY, sp.get("fabric"), DEFAULT_CONFIG.upholstery),
    colour: pick(COLOURS, sp.get("colour"), DEFAULT_CONFIG.colour),
    legs: pick(LEGS, sp.get("legs"), DEFAULT_CONFIG.legs),
  };
}

export function configQuery(c: Config) {
  return new URLSearchParams({ shape: c.shape, fabric: c.upholstery, colour: c.colour, legs: c.legs }).toString();
}
