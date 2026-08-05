"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Filtros } from "@/components/Filtros";
import { MapaSection } from "@/components/MapaSection";
import { SenadoInteractivo } from "@/components/SenadoInteractivo";
import { SenadorCard } from "@/components/SenadorCard";
import { TallyBar } from "@/components/TallyBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { senadores, type Senador } from "@/data/senadores";
import { openMailLink, prefersNativeMail } from "@/lib/device";
import { gmailComposeUrl, buildMensaje, mailtoUrl } from "@/lib/mensaje";
import { cn } from "@/lib/utils";

export function CampaignApp() {
  const [nombre, setNombre] = useState("");
  const [provinciaUser, setProvinciaUser] = useState("");
  const [filterOn, setFilterOn] = useState(true);
  const [provFilter, setProvFilter] = useState("");
  const [flashId, setFlashId] = useState<string | null>(null);

  const provincias = useMemo(
    () => [...new Set(senadores.map((s) => s.provincia))].sort((a, b) => a.localeCompare(b, "es")),
    [],
  );

  const filtered = useMemo(() => {
    let data = senadores;
    if (provFilter) data = data.filter((s) => s.provincia === provFilter);
    if (filterOn) data = data.filter((s) => s.voto !== "En contra");
    return data;
  }, [filterOn, provFilter]);

  const indecisos = filtered.filter((s) => s.voto === "Indeciso");
  const favor = filtered.filter((s) => s.voto === "A favor");
  const contra = filtered.filter((s) => s.voto === "En contra");

  function scrollToLista() {
    document.getElementById("lista-senadores")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function openMailFor(s: Senador) {
    const cuerpo = buildMensaje(s, nombre, provinciaUser);
    if (prefersNativeMail()) {
      openMailLink(mailtoUrl(s, cuerpo));
      return;
    }
    window.open(gmailComposeUrl(s, cuerpo), "_blank", "noopener,noreferrer");
  }

  function scrollToSenador(s: Senador) {
    // Si el filtro oculta la card (ej. "En contra"), la mostramos y scrolleamos.
    const hiddenByFilter =
      (filterOn && s.voto === "En contra") ||
      (provFilter !== "" && s.provincia !== provFilter);

    if (hiddenByFilter) {
      if (filterOn && s.voto === "En contra") setFilterOn(false);
      if (provFilter && s.provincia !== provFilter) setProvFilter("");
      window.setTimeout(() => {
        const el = document.getElementById(`senador-${s.id}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          setFlashId(s.id);
          window.setTimeout(() => setFlashId(null), 1600);
        } else {
          openMailFor(s);
        }
      }, 80);
      return;
    }

    const el = document.getElementById(`senador-${s.id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setFlashId(s.id);
      window.setTimeout(() => setFlashId(null), 1600);
      return;
    }
    openMailFor(s);
  }

  return (
    <div className="min-h-dvh overflow-x-clip bg-[radial-gradient(ellipse_at_top,_#e8f4fc_0%,_#ffffff_55%)]">
      <header className="relative isolate">
        <div className="flex h-2.5 w-full sm:h-3" aria-hidden>
          <span className="h-full flex-1 bg-celeste" />
          <span className="flex h-full flex-[1.2]">
            <span className="h-full flex-1 bg-white" />
            <span className="h-full w-12 shrink-0 bg-sol sm:w-16" />
            <span className="h-full flex-1 bg-white" />
          </span>
          <span className="h-full flex-1 bg-celeste" />
        </div>

        <div
          className={cn(
            "mx-auto max-w-5xl",
            "px-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))] md:px-8",
            "pt-12 pb-14 sm:pt-16 sm:pb-20",
          )}
        >
          <p className="label-tech mb-5 text-[0.8125rem] text-azul sm:mb-6 sm:text-[0.875rem]">
            Senado · 6 de agosto
          </p>
          <h1 className="font-editorial mb-5 max-w-[18ch] text-[clamp(2.75rem,9vw,5rem)] leading-[1.02] font-semibold tracking-tight text-foreground sm:mb-6">
            La tierra argentina no está{" "}
            <span className="text-alerta">en venta.</span>
          </h1>
          <p className="mb-10 max-w-[36ch] text-[clamp(1.125rem,2.8vw,1.375rem)] leading-relaxed text-muted-foreground sm:mb-12">
            Este jueves el Senado vota. Elegí un senador o senadora y mandale el
            mensaje desde tu casilla — te lleva un minuto.
          </p>
          <div className="flex justify-center">
            <Button
              type="button"
              onClick={scrollToLista}
              className="h-14 touch-manipulation rounded-xl bg-sol px-9 text-lg font-extrabold tracking-wide text-[#0A1F44] uppercase shadow-[5px_5px_0_0_#0B3D91] hover:translate-x-px hover:translate-y-px hover:bg-[#FFD100] hover:shadow-[4px_4px_0_0_#0B3D91] sm:h-16 sm:px-11 sm:text-xl"
            >
              Escribile a un senador
            </Button>
          </div>
        </div>
      </header>

      <main
        className={cn(
          "relative mx-auto max-w-7xl",
          "px-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))] md:px-8 lg:px-10",
          "py-8 lg:py-12",
          "pb-[max(3rem,calc(1.5rem+env(safe-area-inset-bottom)))]",
        )}
      >
        <div className="mb-12 lg:mb-14">
          <MapaSection />
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-10 lg:col-span-7">
            <SenadoInteractivo onEscribirle={scrollToSenador} />
          </div>

          <aside className="flex flex-col gap-6 lg:col-span-5 lg:sticky lg:top-6 lg:self-start">
            <TallyBar />
            <Card className="rounded-xl border-2 border-border bg-white shadow-none ring-0">
              <CardHeader className="pb-0">
                <CardTitle className="label-tech text-muted-foreground">
                  Tus datos (se completan solos en cada mensaje)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  <div className="grid min-w-0 gap-1.5">
                    <Label htmlFor="nombre" className="text-[12.5px] text-muted-foreground">
                      Tu nombre
                    </Label>
                    <Input
                      id="nombre"
                      type="text"
                      placeholder="Ej: Luna Gómez"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      autoComplete="name"
                      className="h-12 border-2 bg-white text-base md:text-base"
                    />
                  </div>
                  <div className="grid min-w-0 gap-1.5">
                    <Label htmlFor="provincia" className="text-[12.5px] text-muted-foreground">
                      Tu provincia
                    </Label>
                    <Input
                      id="provincia"
                      type="text"
                      placeholder="Ej: Córdoba"
                      value={provinciaUser}
                      onChange={(e) => setProvinciaUser(e.target.value)}
                      autoComplete="address-level1"
                      className="h-12 border-2 bg-white text-base md:text-base"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Filtros
              filterOn={filterOn}
              onToggleFilter={setFilterOn}
              provincias={provincias}
              provincia={provFilter}
              onProvinciaChange={setProvFilter}
            />
          </aside>
        </div>

        <section id="lista-senadores" className="mt-14 scroll-mt-6 lg:mt-16">
          <div className="mb-8 flex items-end gap-4">
            <div>
              <p className="label-tech mb-2 text-azul">Acción</p>
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Escribile ahora
              </h2>
            </div>
            <span className="mb-2 hidden h-px min-w-12 flex-1 bg-border sm:block" aria-hidden />
          </div>

          {filtered.length === 0 && (
            <div className="rounded-xl border-2 border-dashed border-border bg-hormigon px-4 py-10 text-center text-sm text-muted-foreground">
              No hay senadores para este filtro.
            </div>
          )}

          {indecisos.length > 0 && (
            <>
              <GroupTitle tone="indeciso">
                Indecisos · acá se define ({indecisos.length})
              </GroupTitle>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {indecisos.map((s) => (
                  <SenadorCard
                    key={s.id}
                    senador={s}
                    nombre={nombre}
                    provincia={provinciaUser}
                    highlight={flashId === s.id}
                  />
                ))}
              </div>
            </>
          )}

          {favor.length > 0 && (
            <>
              <GroupTitle tone="favor">
                A favor · hay que presionar igual ({favor.length})
              </GroupTitle>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {favor.map((s) => (
                  <SenadorCard
                    key={s.id}
                    senador={s}
                    nombre={nombre}
                    provincia={provinciaUser}
                    highlight={flashId === s.id}
                  />
                ))}
              </div>
            </>
          )}

          {!filterOn && contra.length > 0 && (
            <>
              <GroupTitle tone="contra">
                En contra · ya están de nuestro lado ({contra.length})
              </GroupTitle>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {contra.map((s) => (
                  <SenadorCard
                    key={s.id}
                    senador={s}
                    nombre={nombre}
                    provincia={provinciaUser}
                    highlight={flashId === s.id}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        <footer className="mt-16 border-t-4 border-hormigon bg-hormigon/60 px-4 py-6 text-center text-[12.5px] leading-snug text-muted-foreground sm:px-6">
          Datos: {senadores.length} senadores · En el celu, &quot;Mandar mail&quot;
          abre tu app de correo con el mensaje listo — vos confirmás el envío.
          Fuente del mapa:{" "}
          <a
            href="https://thomasartopoulos.github.io/mapa_extranjerizacion/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-azul underline-offset-2 hover:underline"
          >
            Observatorio de Tierras (PRIHA)
          </a>
        </footer>
      </main>
    </div>
  );
}

function GroupTitle({
  children,
  tone,
}: {
  children: ReactNode;
  tone: "indeciso" | "favor" | "contra";
}) {
  return (
    <h3
      className={cn(
        "label-tech mt-10 mb-4 flex items-center gap-3",
        tone === "indeciso" && "text-indeciso",
        tone === "favor" && "text-favor",
        tone === "contra" && "text-contra",
      )}
    >
      <span
        className={cn(
          "inline-block size-2.5 shrink-0",
          tone === "indeciso" && "bg-indeciso",
          tone === "favor" && "bg-favor",
          tone === "contra" && "bg-contra",
        )}
        aria-hidden
      />
      <span className="shrink-0">{children}</span>
      <span className="h-px min-w-6 flex-1 bg-border" aria-hidden />
    </h3>
  );
}
