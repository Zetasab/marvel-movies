"use client";

import { ArrowDown, BookmarkCheck } from "lucide-react";

import { Foco } from "@/components/foco";
import { irAPelicula, usePorDondeVoy } from "@/lib/preferencias";
import { cn } from "@/lib/utils";

import { ESTILO_BOTON, ESTILO_CAJA_BOTON, ESTILO_ICONO_BOTON } from "./boton-mapa";

// Solo aparece si la película marcada con «Voy por aquí» está en este listado
export function BotonSeguir({ ids }: { ids: string[] }) {
  const porDondeVoy = usePorDondeVoy();
  if (!porDondeVoy || !ids.includes(porDondeVoy.id)) return null;

  return (
    <Foco className={cn(ESTILO_CAJA_BOTON, "entrada")}>
      <button
        type="button"
        onClick={() => irAPelicula(porDondeVoy.id)}
        title={`Ir a ${porDondeVoy.titulo}`}
        className={cn(ESTILO_BOTON, "max-w-[calc(100vw-2rem)]")}
      >
        <span className={cn(ESTILO_ICONO_BOTON, "group-hover:-translate-y-0.5")}>
          <BookmarkCheck className="size-5 fill-neon/30" />
        </span>
        <span className="flex min-w-0 flex-col items-start leading-tight">
          <span className="transition-colors duration-300 group-hover:text-neon">Seguir por donde iba</span>
          <span className="max-w-56 truncate text-xs font-normal text-muted-foreground">{porDondeVoy.titulo}</span>
        </span>
        <ArrowDown className="flecha-bajar size-4 shrink-0 text-neon" />
      </button>
    </Foco>
  );
}
