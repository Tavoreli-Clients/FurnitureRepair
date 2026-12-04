"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DEFAULT_CONFIG, type Config } from "./options";

const SofaScene = dynamic(() => import("./SofaScene"), { ssr: false });

export function Sofa3DPreview({ config = { ...DEFAULT_CONFIG, colour: "navy", upholstery: "velvet" } }: { config?: Config }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShow(true);
        io.disconnect();
      }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="absolute inset-0 bg-[#efe9df]">
      {show ? (
        <SofaScene config={config} interactive={false} />
      ) : (
        <Image src="/media/renders/sofa-3d-studio.webp" alt="3D render of a sofa" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
      )}
    </div>
  );
}
