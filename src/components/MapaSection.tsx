"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAPA_URL = "https://thomasartopoulos.github.io/mapa_extranjerizacion/";

export function MapaSection() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  function toggle() {
    setOpen((prev) => {
      const next = !prev;
      if (next) setLoaded(true);
      return next;
    });
  }

  return (
    <section className="pt-2" aria-labelledby="mapa-title">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-6 bg-celeste-deep" aria-hidden />
        <h2 id="mapa-title" className="label-tech text-azul">
          Extranjerización de tierras en Argentina
        </h2>
      </div>
      <p className="mb-4 max-w-[58ch] text-[14.5px] text-muted-foreground">
        Mapa interactivo del Observatorio de Tierras (PRIHA). Explorá por
        departamento el porcentaje de extranjerización y capas de parques,
        glaciares, minería y comunidades originarias.
      </p>

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="mapa-panel"
        className={cn(
          "group flex w-full touch-manipulation items-center justify-between gap-3 rounded-xl border-2 border-border bg-white px-4 py-3.5 text-left transition-colors",
          "hover:border-azul/40 hover:bg-secondary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        )}
      >
        <span className="text-[15px] font-semibold text-azul">
          {open ? "Ocultar mapa" : "Expandir para ver el mapa"}
        </span>
        <ChevronDown
          aria-hidden
          className={cn(
            "size-5 shrink-0 text-azul transition-transform duration-300 ease-out",
            open && "rotate-180",
          )}
        />
      </button>

      <div
        id="mapa-panel"
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <figure className="m-0 mt-3 w-full overflow-hidden rounded-xl border-2 border-border bg-black [-webkit-overflow-scrolling:touch]">
            {loaded ? (
              <iframe
                src={MAPA_URL}
                title="Mapa de extranjerización de tierras en Argentina"
                className="block h-[min(72vh,640px)] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allow="geolocation; fullscreen"
              />
            ) : null}
          </figure>
          {open ? (
            <p className="mt-3 mb-0">
              <a
                href={MAPA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "link" }),
                  "inline-flex h-11 items-center px-0 text-[15px] font-bold text-azul no-underline hover:text-foreground",
                )}
              >
                Abrir en pantalla completa →
              </a>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
