"use client";

import { useState, useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "@/components/ui/card";
import type { Senador } from "@/data/senadores";
import { senadorFotoUrl } from "@/data/senadores";
import {
  canNativeShare,
  copyToClipboard,
  openMailLink,
  prefersNativeMail,
} from "@/lib/device";
import {
  ASUNTO,
  buildMensaje,
  gmailComposeUrl,
  mailtoUrl,
} from "@/lib/mensaje";
import { cn } from "@/lib/utils";

type Props = {
  senador: Senador;
  nombre: string;
  provincia: string;
  highlight?: boolean;
};

function votoBadgeClass(voto: Senador["voto"]) {
  if (voto === "Indeciso") {
    return "rounded-md border-transparent bg-indeciso-bg font-sans text-[11px] font-bold tracking-[0.08em] text-indeciso uppercase";
  }
  if (voto === "A favor") {
    return "rounded-md border-transparent bg-favor-bg font-sans text-[11px] font-bold tracking-[0.08em] text-favor uppercase";
  }
  return "rounded-md border-transparent bg-contra-bg font-sans text-[11px] font-bold tracking-[0.08em] text-contra uppercase";
}

function subscribeMedia(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const mqs = [
    window.matchMedia("(pointer: coarse)"),
    window.matchMedia("(max-width: 720px)"),
  ];
  mqs.forEach((mq) => mq.addEventListener("change", onChange));
  return () => mqs.forEach((mq) => mq.removeEventListener("change", onChange));
}

function useNativeMail() {
  return useSyncExternalStore(subscribeMedia, prefersNativeMail, () => false);
}

function useShareOk() {
  return useSyncExternalStore(
    () => () => {},
    canNativeShare,
    () => false,
  );
}

export function SenadorCard({
  senador,
  nombre,
  provincia,
  highlight = false,
}: Props) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [hint, setHint] = useState("");
  const [copied, setCopied] = useState<"texto" | "email" | null>(null);
  const nativeMail = useNativeMail();
  const shareOk = useShareOk();

  const cuerpo = () => buildMensaje(senador, nombre, provincia);
  const mailto = mailtoUrl(senador, cuerpo());

  function scheduleMailtoHint() {
    window.setTimeout(() => {
      if (document.hasFocus()) {
        setHint(
          'Si no se abrió el mail, tocá "Copiar texto" y "Copiar email" y pegalos en tu app.',
        );
      }
    }, 1200);
  }

  function openGmail() {
    // En celu Gmail web compose suele fallar (sobre todo iOS): usamos mailto.
    if (prefersNativeMail()) {
      openMailLink(mailto);
      scheduleMailtoHint();
      return;
    }
    window.open(gmailComposeUrl(senador, cuerpo()), "_blank", "noopener,noreferrer");
  }

  function openMailto() {
    openMailLink(mailto);
    scheduleMailtoHint();
  }

  async function share() {
    const text = cuerpo();
    if (canNativeShare()) {
      try {
        await navigator.share({
          title: ASUNTO,
          text: `Para: ${senador.email}\nAsunto: ${ASUNTO}\n\n${text}`,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    openMailto();
  }

  async function copyText(label: "texto" | "email") {
    const value = label === "texto" ? cuerpo() : senador.email;
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopied(label);
      window.setTimeout(() => setCopied(null), 1500);
    } else {
      setHint("No se pudo copiar. Abrí el mensaje y seleccioná el texto a mano.");
    }
  }

  return (
    <Card
      id={`senador-${senador.id}`}
      size="sm"
      className={cn(
        "h-full scroll-mt-20 rounded-xl border-2 border-border bg-white shadow-none ring-0 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-celeste-deep",
        highlight && "border-sol outline-2 outline-offset-2 outline-sol",
      )}
    >
      <CardHeader className="@container/card-header flex flex-col items-start gap-3">
        <div className="flex w-full items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <img
              src={senadorFotoUrl(senador.id)}
              alt=""
              width={52}
              height={52}
              className="size-[52px] shrink-0 rounded-full border-2 border-border object-cover object-top"
            />
            <div className="min-w-0">
              <CardTitle className="text-base font-bold break-words text-foreground">
                {senador.nombre}
              </CardTitle>
              <CardDescription className="mt-0.5 font-medium">
                {senador.provincia}
                {senador.bloque ? ` · ${senador.bloque}` : ""}
              </CardDescription>
            </div>
          </div>
          <CardAction className="static">
            <Badge className={cn("h-auto px-2.5 py-1.5", votoBadgeClass(senador.voto))}>
              {senador.voto}
            </Badge>
          </CardAction>
        </div>
        {(senador.telefono || senador.internos || senador.redes) && (
          <div className="flex w-full flex-col gap-1.5 text-[12px] leading-snug text-muted-foreground">
            {senador.telefono && (
              <p className="m-0">
                Tel. {senador.telefono}
                {senador.internos ? ` · int. ${senador.internos}` : ""}
              </p>
            )}
            {senador.redes && (
              <div className="flex flex-wrap gap-x-2.5 gap-y-1">
                {senador.redes.facebook && (
                  <a
                    href={senador.redes.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-celeste-deep underline-offset-2 hover:underline"
                  >
                    Facebook
                  </a>
                )}
                {senador.redes.twitter && (
                  <a
                    href={senador.redes.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-celeste-deep underline-offset-2 hover:underline"
                  >
                    X
                  </a>
                )}
                {senador.redes.instagram && (
                  <a
                    href={senador.redes.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-celeste-deep underline-offset-2 hover:underline"
                  >
                    Instagram
                  </a>
                )}
                {senador.redes.youtube && (
                  <a
                    href={senador.redes.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-celeste-deep underline-offset-2 hover:underline"
                  >
                    YouTube
                  </a>
                )}
                {senador.redes.tiktok && (
                  <a
                    href={senador.redes.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-celeste-deep underline-offset-2 hover:underline"
                  >
                    TikTok
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <div className="mt-auto grid grid-cols-1 gap-2">
          {nativeMail ? (
            <a
              href={mailto}
              onClick={scheduleMailtoHint}
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-11 w-full touch-manipulation bg-sol text-[15px] font-extrabold text-[#0A1F44] shadow-[3px_3px_0_0_#0B3D91] hover:bg-[#FFD100]",
              )}
            >
              Mandar mail
            </a>
          ) : (
            <Button
              type="button"
              onClick={openGmail}
              className="h-11 w-full touch-manipulation bg-sol text-[15px] font-extrabold text-[#0A1F44] shadow-[3px_3px_0_0_#0B3D91] hover:bg-[#FFD100]"
            >
              Abrir en Gmail
            </Button>
          )}
          {shareOk && (
            <Button
              type="button"
              variant="secondary"
              onClick={share}
              className="h-11 w-full touch-manipulation border border-border font-semibold"
            >
              Compartir
            </Button>
          )}
          <div className="grid grid-cols-2 gap-2">
            {!nativeMail && (
              <a
                href={mailto}
                onClick={scheduleMailtoHint}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 touch-manipulation border-2 font-semibold",
                )}
              >
                Mi mail
              </a>
            )}
            <Button
              type="button"
              variant="outline"
              onClick={() => setPreviewOpen((o) => !o)}
              className="h-11 touch-manipulation border-2 font-semibold"
            >
              {previewOpen ? "Ocultar" : "Mensaje"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => copyText("texto")}
              className="h-11 touch-manipulation border-2 font-semibold"
            >
              {copied === "texto" ? "✓" : "Copiar texto"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => copyText("email")}
              className="h-11 touch-manipulation border-2 font-semibold"
            >
              {copied === "email" ? "✓" : "Copiar email"}
            </Button>
          </div>
        </div>
      </CardContent>

      {(previewOpen || hint) && (
        <CardFooter className="flex-col items-stretch gap-2.5 border-t-2 border-border bg-hormigon/50">
          {previewOpen && (
            <pre className="max-h-[40vh] overflow-auto rounded-lg border border-border bg-white p-3 font-sans text-sm whitespace-pre-wrap text-muted-foreground [overflow-wrap:anywhere] [-webkit-overflow-scrolling:touch]">
              {cuerpo()}
            </pre>
          )}
          {hint && (
            <p className="m-0 text-[13px] leading-snug text-indeciso">{hint}</p>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
