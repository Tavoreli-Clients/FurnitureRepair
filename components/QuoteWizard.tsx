"use client";

import { useEffect, useRef, useState } from "react";
import { upload } from "@vercel/blob/client";
import { Camera, Check, ChevronLeft, ImagePlus, Loader2, X } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { track } from "@/lib/track";

type ServiceOpt = { id: string; name: string; benefit: string };

const FURNITURE = ["Sofa", "Sectional / L-shape", "Recliner", "Armchair", "Dining chairs", "Dining table", "Bed or headboard", "Mattress", "Curtains", "Other"];
const PROBLEMS = [
  "Torn or worn fabric",
  "Peeling leather",
  "Sagging seat or flat cushions",
  "Broken or wobbly frame",
  "Recliner mechanism stuck",
  "Stains or needs cleaning",
  "Scratched or dull wood",
  "Want a new colour or fabric",
];
const TIMES = ["Any time", "Morning", "Afternoon", "Evening"];
const MAX_PHOTOS = 6;
const STEPS = ["Service", "Furniture", "What's wrong", "Photos", "Your details"];

type Photo = { id: string; file: File; preview: string };

async function shrink(file: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export function QuoteWizard({ services }: { services: ServiceOpt[] }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [furniture, setFurniture] = useState("");
  const [seats, setSeats] = useState("");
  const [problems, setProblems] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [time, setTime] = useState(TIMES[0]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [uploadsEnabled, setUploadsEnabled] = useState<boolean | null>(null);
  const [done, setDone] = useState<null | { mode: "uploaded" | "shared" | "manual"; href: string }>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("service");
    // Pre-select the service passed in the link (read after hydration, as the page is static).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (s && services.some((x) => x.id === s)) setService(s);
    fetch("/api/upload")
      .then((r) => r.json())
      .then((d: { enabled: boolean }) => setUploadsEnabled(d.enabled))
      .catch(() => setUploadsEnabled(false));
  }, [services]);

  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.preview)), [photos]);

  const go = (n: number) => {
    setError("");
    setStep(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validate = (): string => {
    if (step === 0 && !service) return "Choose a service to continue.";
    if (step === 1 && !furniture) return "Choose the type of furniture.";
    if (step === 2 && problems.length === 0 && details.trim().length < 5) return "Tick at least one problem or describe what you need.";
    if (step === 3 && photos.length === 0) return "Add at least one photo of the furniture. Photos let us price the job accurately.";
    if (step === 4 && name.trim().length < 2) return "Please enter your name.";
    if (step === 4 && area.trim().length < 2) return "Please enter your area or estate.";
    return "";
  };

  const next = () => {
    const e = validate();
    if (e) return setError(e);
    go(step + 1);
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const imgs = Array.from(list).filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    const room = MAX_PHOTOS - photos.length;
    const add = imgs.slice(0, room).map((file) => ({ id: crypto.randomUUID(), file, preview: URL.createObjectURL(file) }));
    setPhotos((p) => [...p, ...add]);
    setError(imgs.length > room ? `You can add up to ${MAX_PHOTOS} photos.` : "");
  };

  const serviceName = services.find((s) => s.id === service)?.name ?? service;

  const message = (photoUrls: string[]) =>
    [
      "Hello Furniture Repair, I'd like a quote.",
      "",
      `Service: ${serviceName}`,
      `Furniture: ${furniture}${seats ? ` (${seats})` : ""}`,
      problems.length ? `Problems: ${problems.join(", ")}` : null,
      details.trim() ? `Details: ${details.trim()}` : null,
      `Name: ${name.trim()}`,
      `Area: ${area.trim()}`,
      `Best time to contact: ${time}`,
      "",
      photoUrls.length ? `Photos (${photoUrls.length}):\n${photoUrls.join("\n")}` : `I'm attaching ${photos.length} photo${photos.length > 1 ? "s" : ""}.`,
    ]
      .filter((x) => x !== null)
      .join("\n");

  const waHref = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  /** Marks the quote as sent (photos uploaded, shared, or handed to WhatsApp) and records the conversion. */
  const finish = (d: { mode: "uploaded" | "shared" | "manual"; href: string }) => {
    track("quote_submit", { service, method: d.mode, photos: photos.length });
    setDone(d);
  };

  const submit = async () => {
    const e = validate();
    if (e) return setError(e);
    setBusy(true);
    setError("");
    const files = await Promise.all(photos.map((p) => shrink(p.file)));

    if (uploadsEnabled) {
      try {
        const urls: string[] = [];
        const stamp = new Date().toISOString().slice(0, 10);
        for (const [i, f] of files.entries()) {
          setProgress(`Uploading photo ${i + 1} of ${files.length}...`);
          const res = await upload(`quotes/${stamp}/${f.name}`, f, { access: "public", handleUploadUrl: "/api/upload" });
          urls.push(res.url);
        }
        const href = waHref(message(urls));
        finish({ mode: "uploaded", href });
        window.open(href, "_blank", "noopener");
        setBusy(false);
        setProgress("");
        return;
      } catch {
        setProgress("");
        // fall through to sharing the photos directly
      }
    }

    const text = message([]);
    const shareData = { files, text };
    if (typeof navigator.canShare === "function" && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        finish({ mode: "shared", href: waHref(text) });
        setBusy(false);
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") {
          setBusy(false);
          return;
        }
      }
    }
    const href = waHref(text);
    finish({ mode: "manual", href });
    window.open(href, "_blank", "noopener");
    setBusy(false);
  };

  if (done) {
    return (
      <div ref={topRef} className="mx-auto max-w-2xl rounded-[6px] bg-white p-8 md:p-10">
        <Check className="h-10 w-10 text-[#1f8f4e]" aria-hidden />
        <h2 className="mt-4 text-3xl font-semibold">
          {done.mode === "uploaded" ? "Your photos are uploaded." : done.mode === "shared" ? "Sent to WhatsApp." : "Nearly done: attach your photos."}
        </h2>
        {done.mode === "uploaded" && (
          <p className="mt-3 text-stone">
            WhatsApp should have opened with your request and links to your photos. Press send there and we&rsquo;ll reply with a price.
          </p>
        )}
        {done.mode === "shared" && <p className="mt-3 text-stone">Choose our chat in WhatsApp and press send. We&rsquo;ll reply with a price.</p>}
        {done.mode === "manual" && (
          <>
            <p className="mt-3 text-stone">
              WhatsApp has opened with your request. Before you press send, tap the attach button in WhatsApp and add these {photos.length} photo
              {photos.length > 1 ? "s" : ""}:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {photos.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.id} src={p.preview} alt="" className="h-20 w-20 rounded-[6px] object-cover" />
              ))}
            </div>
          </>
        )}
        <a href={done.href} target="_blank" rel="noopener" className="btn btn-primary mt-8">
          <WhatsAppIcon /> Open WhatsApp again
        </a>
      </div>
    );
  }

  return (
    <div ref={topRef} className="mx-auto max-w-3xl scroll-mt-24">
      <ol className="flex gap-2" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} className="flex-1">
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-crimson" : "bg-line"}`} />
            <span className={`mt-2 hidden text-xs font-semibold sm:block ${i === step ? "text-charcoal" : "text-stone"}`}>{s}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-stone sm:hidden">
        Step {step + 1} of {STEPS.length}: {STEPS[step]}
      </p>

      <div className="mt-8 rounded-[6px] bg-white p-6 md:p-10">
        {step === 0 && (
          <fieldset>
            <legend className="font-display text-2xl font-semibold">What do you need?</legend>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <label
                  key={s.id}
                  className={`cursor-pointer rounded-[6px] border-2 p-4 transition-colors ${service === s.id ? "border-crimson bg-crimson/5" : "border-line hover:border-stone"}`}
                >
                  <input type="radio" name="service" value={s.id} className="sr-only" checked={service === s.id} onChange={() => setService(s.id)} />
                  <span className="block font-bold">{s.name}</span>
                  <span className="mt-1 block text-sm text-stone">{s.benefit}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="font-display text-2xl font-semibold">What kind of furniture?</legend>
            <div className="mt-6 flex flex-wrap gap-2">
              {FURNITURE.map((f) => (
                <label key={f} className={`pill cursor-pointer ${furniture === f ? "is-active" : ""}`}>
                  <input type="radio" name="furniture" className="sr-only" checked={furniture === f} onChange={() => setFurniture(f)} />
                  {f}
                </label>
              ))}
            </div>
            <label className="mt-8 block">
              <span className="text-sm font-bold">Size or number of seats (optional)</span>
              <input className="field mt-2" value={seats} onChange={(e) => setSeats(e.target.value)} placeholder="e.g. 3-seater, 7-seater set, queen bed" />
            </label>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="font-display text-2xl font-semibold">What&rsquo;s wrong, or what would you like?</legend>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {PROBLEMS.map((p) => {
                const on = problems.includes(p);
                return (
                  <label key={p} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-[6px] border px-4 ${on ? "border-crimson bg-crimson/5" : "border-line"}`}>
                    <input
                      type="checkbox"
                      className="h-5 w-5 accent-crimson"
                      checked={on}
                      onChange={() => setProblems((x) => (on ? x.filter((y) => y !== p) : [...x, p]))}
                    />
                    {p}
                  </label>
                );
              })}
            </div>
            <label className="mt-6 block">
              <span className="text-sm font-bold">Anything else we should know?</span>
              <textarea className="field mt-2 min-h-28" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Describe the problem, or the fabric and colour you'd like." />
            </label>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend className="font-display text-2xl font-semibold">Add photos of the furniture</legend>
            <p className="mt-2 text-stone">
              At least one photo is required. Show the whole piece and a close-up of the damage. Up to {MAX_PHOTOS} photos.
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              id="quote-photos"
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = "";
              }}
            />
            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {photos.map((p) => (
                <div key={p.id} className="relative aspect-square overflow-hidden rounded-[6px] bg-ivory">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.preview} alt="Your photo" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    aria-label="Remove photo"
                    onClick={() => setPhotos((x) => x.filter((y) => y.id !== p.id))}
                    className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full bg-charcoal/80 text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {photos.length < MAX_PHOTOS && (
                <label
                  htmlFor="quote-photos"
                  className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-[6px] border-2 border-dashed border-line text-center text-sm font-semibold text-stone hover:border-crimson hover:text-crimson"
                >
                  {photos.length ? <ImagePlus className="h-7 w-7" aria-hidden /> : <Camera className="h-7 w-7" aria-hidden />}
                  {photos.length ? "Add more" : "Take or choose photos"}
                </label>
              )}
            </div>
          </fieldset>
        )}

        {step === 4 && (
          <fieldset className="grid gap-5">
            <legend className="font-display text-2xl font-semibold">Where should we reply?</legend>
            <label className="block">
              <span className="text-sm font-bold">Your name</span>
              <input className="field mt-2" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </label>
            <label className="block">
              <span className="text-sm font-bold">Area or estate</span>
              <input className="field mt-2" value={area} onChange={(e) => setArea(e.target.value)} autoComplete="address-level2" placeholder="Your estate and town" />
            </label>
            <div>
              <span className="text-sm font-bold">Best time to contact you</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {TIMES.map((t) => (
                  <label key={t} className={`pill cursor-pointer ${time === t ? "is-active" : ""}`}>
                    <input type="radio" name="time" className="sr-only" checked={time === t} onChange={() => setTime(t)} />
                    {t}
                  </label>
                ))}
              </div>
            </div>
            <p className="text-sm text-stone">
              We&rsquo;ll reply on WhatsApp.{" "}
              {uploadsEnabled === false && "Your photos will go with your message when WhatsApp opens."}
            </p>
          </fieldset>
        )}

        {error && (
          <p role="alert" className="mt-6 rounded-[6px] bg-crimson/10 p-3 text-sm font-semibold text-crimson">
            {error}
          </p>
        )}
        {progress && (
          <p aria-live="polite" className="mt-6 text-sm text-stone">
            {progress}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 0 ? (
            <button type="button" className="btn" onClick={() => go(step - 1)}>
              <ChevronLeft className="h-4 w-4" aria-hidden /> Back
            </button>
          ) : (
            <span />
          )}
          {step < STEPS.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={next}>
              Continue
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={submit} disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <WhatsAppIcon />} Send on WhatsApp
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
