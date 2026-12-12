"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Check, Link2, RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "../WhatsAppIcon";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { COLOURS, configQuery, DEFAULT_CONFIG, LEGS, parseConfig, SHAPES, UPHOLSTERY, type Config } from "./options";

const SofaScene = dynamic(() => import("./SofaScene"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm text-stone">Loading 3D view...</div>,
});

const TABS = ["Shape", "Upholstery", "Colour", "Legs"] as const;

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function SofaConfigurator() {
  const [config, setConfig] = useState<Config>(DEFAULT_CONFIG);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Shape");
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Restore a shared design from the link (read after hydration, as the page is static).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConfig(parseConfig(new URLSearchParams(window.location.search)));
    setWebgl(hasWebGL());
  }, []);

  useEffect(() => {
    const url = `${window.location.pathname}?${configQuery(config)}`;
    window.history.replaceState(null, "", url);
  }, [config]);

  const set = (k: keyof Config, v: string) => setConfig((c) => ({ ...c, [k]: v }));
  const shape = SHAPES.find((s) => s.id === config.shape)!;
  const up = UPHOLSTERY.find((u) => u.id === config.upholstery)!;
  const colour = COLOURS.find((c) => c.id === config.colour)!;
  const legs = LEGS.find((l) => l.id === config.legs)!;

  const summary = `${shape.label} sofa in ${colour.label.toLowerCase()} ${up.label.toLowerCase()}, with ${legs.label.toLowerCase()} legs`;

  const shareUrl = () => `${window.location.origin}/studio?${configQuery(config)}`;
  const orderHref = () =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Hello Furniture Repair, I designed a sofa in your 3D Studio:\n${summary}.\nCould you share the price and options?\n${shareUrl()}`,
    )}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[#efe9df] lg:aspect-auto lg:min-h-[560px]">
        {webgl === false ? (
          <div className="grid h-full place-items-center p-10 text-center">
            <div>
              <div className="mx-auto h-24 w-24 rounded-full" style={{ background: colour.hex }} />
              <p className="mt-4 font-display text-xl">{summary}</p>
              <p className="mt-2 text-sm text-stone">This device can&rsquo;t show the 3D view, but you can still choose your options and send them to us.</p>
            </div>
          </div>
        ) : webgl ? (
          <SofaScene config={config} />
        ) : null}
        <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-stone">
          Drag to turn · pinch or scroll to zoom
        </p>
      </div>

      <div className="rounded-[6px] bg-white p-6">
        <div role="tablist" aria-label="Sofa options" className="grid grid-cols-4 border-b border-line">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`-mb-px border-b-2 py-3 text-sm font-bold ${tab === t ? "border-crimson text-crimson" : "border-transparent text-stone"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="min-h-[220px] py-6">
          {tab === "Shape" && (
            <div className="grid grid-cols-2 gap-2">
              {SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={config.shape === s.id}
                  onClick={() => set("shape", s.id)}
                  className={`min-h-14 rounded-[6px] border-2 px-3 text-left text-sm font-semibold ${config.shape === s.id ? "border-charcoal" : "border-line"}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
          {tab === "Upholstery" && (
            <div className="grid grid-cols-2 gap-2">
              {UPHOLSTERY.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  aria-pressed={config.upholstery === u.id}
                  onClick={() => set("upholstery", u.id)}
                  className={`min-h-14 rounded-[6px] border-2 px-3 text-left text-sm font-semibold ${config.upholstery === u.id ? "border-charcoal" : "border-line"}`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          )}
          {tab === "Colour" && (
            <div>
              <div className="flex flex-wrap gap-3">
                {COLOURS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={c.label}
                    aria-pressed={config.colour === c.id}
                    onClick={() => set("colour", c.id)}
                    className={`relative h-12 w-12 rounded-full ring-offset-2 ${config.colour === c.id ? "ring-2 ring-charcoal" : "ring-1 ring-line"}`}
                    style={{ background: c.hex }}
                  >
                    {config.colour === c.id && <Check className="absolute inset-0 m-auto h-5 w-5 text-white mix-blend-difference" aria-hidden />}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold">{colour.label}</p>
            </div>
          )}
          {tab === "Legs" && (
            <div className="grid grid-cols-2 gap-2">
              {LEGS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={config.legs === l.id}
                  onClick={() => set("legs", l.id)}
                  className={`flex min-h-14 items-center gap-3 rounded-[6px] border-2 px-3 text-left text-sm font-semibold ${config.legs === l.id ? "border-charcoal" : "border-line"}`}
                >
                  <span className="h-6 w-6 rounded-full" style={{ background: l.hex }} aria-hidden />
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-[6px] bg-ivory p-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-stone">Your design</p>
          <p className="mt-1 font-semibold">{summary}</p>
        </div>
        <div className="mt-4 grid gap-2">
          <a href="#" data-track="studio_design_send" onClick={(e) => (e.currentTarget.href = orderHref())} target="_blank" rel="noopener" className="btn btn-primary">
            <WhatsAppIcon /> Send this design on WhatsApp
          </a>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className="btn btn-outline"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(shareUrl());
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2500);
                } catch {}
              }}
            >
              <Link2 className="h-4 w-4" aria-hidden /> {copied ? "Copied" : "Copy link"}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setConfig(DEFAULT_CONFIG)}>
              <RotateCcw className="h-4 w-4" aria-hidden /> Reset
            </button>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-stone">
          3D preview of the style and colour. Your sofa is made by hand to your measurements, and colours on screen are a guide: we&rsquo;ll send photos of real fabric samples.
        </p>
      </div>
    </div>
  );
}
