"use client";

import Image from "next/image";
import { useMemo, useState, type KeyboardEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SENADO_IMAGE_READY,
  SENADO_IMG_ASPECT,
  senadoHotspots,
} from "@/data/senadoHotspots";
import {
  getSenadorById,
  senadorFotoUrl,
  type Senador,
  type Voto,
} from "@/data/senadores";
import { cn } from "@/lib/utils";

type Props = {
  onEscribirle: (senador: Senador) => void;
};

function votoBadgeClass(voto: Voto) {
  if (voto === "Indeciso") {
    return "rounded-md border-transparent bg-indeciso-bg font-sans text-[11px] font-bold tracking-[0.08em] text-indeciso uppercase";
  }
  if (voto === "A favor") {
    return "rounded-md border-transparent bg-favor-bg font-sans text-[11px] font-bold tracking-[0.08em] text-favor uppercase";
  }
  return "rounded-md border-transparent bg-contra-bg font-sans text-[11px] font-bold tracking-[0.08em] text-contra uppercase";
}

function ringStroke(voto: Voto) {
  if (voto === "Indeciso") return "var(--indeciso)";
  if (voto === "A favor") return "var(--favor)";
  return "var(--contra)";
}

export function SenadoInteractivo({ onEscribirle }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeSenador = useMemo(
    () => (activeId ? getSenadorById(activeId) : undefined),
    [activeId],
  );

  const seats = useMemo(() => {
    const out: {
      senador: Senador;
      cx: number;
      cy: number;
      r: number;
    }[] = [];
    for (const h of senadoHotspots) {
      const s = getSenadorById(h.senadorId);
      if (!s || h.shape.type !== "circle") continue;
      out.push({ senador: s, cx: h.shape.cx, cy: h.shape.cy, r: h.shape.r });
    }
    return out;
  }, []);

  if (!SENADO_IMAGE_READY) {
    return (
      <section aria-labelledby="senado-foto-title">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-6 bg-celeste-deep" aria-hidden />
          <h2 id="senado-foto-title" className="label-tech text-azul">
            El Senado, banca por banca
          </h2>
        </div>
        <p className="mb-4 max-w-[56ch] text-[14.5px] text-muted-foreground">
          Cuando tengamos la foto del recinto, cada zona será tocable.
        </p>
      </section>
    );
  }

  const { w: IMG_W, h: IMG_H } = SENADO_IMG_ASPECT;

  return (
    <section aria-labelledby="senado-foto-title">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-6 bg-celeste-deep" aria-hidden />
        <h2 id="senado-foto-title" className="label-tech text-azul">
          El Senado, banca por banca
        </h2>
      </div>
      <p className="mb-3 max-w-[56ch] text-[14.5px] text-muted-foreground">
        Tocá una cara para ver su posición y escribirle.
      </p>

      <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] font-semibold">
        <li className="flex items-center gap-1.5 text-contra">
          <span className="size-2.5 rounded-full bg-contra" aria-hidden />
          Rojo · en contra
        </li>
        <li className="flex items-center gap-1.5 text-indeciso">
          <span className="size-2.5 rounded-full bg-indeciso" aria-hidden />
          Amarillo · indeciso
        </li>
        <li className="flex items-center gap-1.5 text-favor">
          <span className="size-2.5 rounded-full bg-favor" aria-hidden />
          Verde · a favor
        </li>
      </ul>

      <div className="relative overflow-hidden rounded-xl border-2 border-border bg-black">
        <Image
          src="/senado-v2.jpg"
          alt="Hemiciclo del Senado de la Nación"
          width={IMG_W}
          height={IMG_H}
          className="pointer-events-none block h-auto w-full select-none"
          sizes="(max-width: 1024px) 100vw, 55vw"
          priority
        />

        <svg
          className="absolute inset-0 size-full touch-manipulation"
          viewBox={`0 0 ${IMG_W} ${IMG_H}`}
          preserveAspectRatio="none"
          role="group"
          aria-label="Senadores del hemiciclo"
        >
          {seats.map(({ senador, cx, cy, r }) => {
            const active = activeId === senador.id;
            return (
              <circle
                key={senador.id}
                cx={(cx / 100) * IMG_W}
                cy={(cy / 100) * IMG_H}
                r={(r / 100) * IMG_W}
                fill={active ? "rgba(255,255,255,0.12)" : "transparent"}
                stroke={ringStroke(senador.voto)}
                strokeWidth={active ? 4 : 3}
                className="cursor-pointer"
                tabIndex={0}
                role="button"
                aria-label={`${senador.nombre}, ${senador.voto}`}
                aria-pressed={active}
                onClick={() =>
                  setActiveId((id) => (id === senador.id ? null : senador.id))
                }
                onKeyDown={(e: KeyboardEvent<SVGCircleElement>) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId((id) =>
                      id === senador.id ? null : senador.id,
                    );
                  }
                }}
              />
            );
          })}
        </svg>

        {activeSenador && (
          <div
            className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-[30] w-[min(300px,calc(100%-20px))] -translate-x-1/2 rounded-xl border-2 border-foreground bg-white p-3.5 shadow-[6px_6px_0_0_#0B3D91]"
            role="dialog"
            aria-live="polite"
          >
            <button
              type="button"
              className="absolute top-1.5 right-1.5 flex size-12 items-center justify-center rounded-md text-[2rem] leading-none text-muted-foreground hover:bg-secondary hover:text-foreground"
              onClick={() => setActiveId(null)}
              aria-label="Cerrar"
            >
              ×
            </button>
            <div className="flex items-start gap-3 pr-10">
              <Image
                src={senadorFotoUrl(activeSenador.id)}
                alt=""
                width={56}
                height={56}
                className="size-14 shrink-0 rounded-full border-2 border-border object-cover object-top"
              />
              <div className="min-w-0">
                <div className="text-[15px] font-bold leading-snug">
                  {activeSenador.nombre}
                </div>
                <div className="mt-0.5 text-[13px] text-muted-foreground">
                  {activeSenador.provincia}
                  {activeSenador.bloque ? ` · ${activeSenador.bloque}` : ""}
                </div>
                <Badge
                  className={cn(
                    "mt-2 h-auto px-2 py-1",
                    votoBadgeClass(activeSenador.voto),
                  )}
                >
                  {activeSenador.voto}
                </Badge>
              </div>
            </div>
            <Button
              type="button"
              className="mt-3 h-11 w-full touch-manipulation bg-sol text-[15px] font-extrabold text-[#0A1F44] shadow-[3px_3px_0_0_#0B3D91] hover:bg-[#FFD100]"
              onClick={() => onEscribirle(activeSenador)}
            >
              Escribirle
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
