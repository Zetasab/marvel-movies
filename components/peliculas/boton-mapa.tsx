import { ArrowRight, Waypoints } from "lucide-react";
import Link from "next/link";

import { Foco } from "@/components/foco";
import { cn } from "@/lib/utils";

// Compartidos con BotonSeguir para que los dos botones de cabecera se vean iguales
export const ESTILO_CAJA_BOTON =
  "cristal-marcado w-fit shrink-0 rounded-full outline-offset-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-neon transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_34px_-14px_var(--neon)]";
export const ESTILO_BOTON =
  "group flex cursor-pointer items-center gap-3 rounded-full py-3 pr-5 pl-3 text-base font-medium whitespace-nowrap outline-none";
export const ESTILO_ICONO_BOTON =
  "flex size-9 items-center justify-center rounded-full bg-neon/15 text-neon transition-[rotate,scale,background-color] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:scale-110 group-hover:bg-neon/25";

// Botón "Ver el mapa" junto al texto de cada página de películas; `href` ya lleva los filtros del mapa
export function BotonMapa({ href, className }: { href: string; className?: string }) {
  return (
    <Foco className={cn(ESTILO_CAJA_BOTON, className)}>
      <Link href={href} className={ESTILO_BOTON}>
        <span className={cn(ESTILO_ICONO_BOTON, "group-hover:-rotate-12")}>
          <Waypoints className="size-5" />
        </span>
        <span className="transition-colors duration-300 group-hover:text-neon">Ver el mapa</span>
        <ArrowRight className="size-4 text-neon transition-transform duration-300 group-hover:translate-x-1.5" />
      </Link>
    </Foco>
  );
}
