import { cn } from "../lib/cn";
import { brand } from "../config/brand";

/**
 * Lockup de co-marca: [marca do sindicato] × [Elih Seguros].
 * O lado do sindicato é tipográfico (fonte display do design system) para
 * garantir consistência e manter o projeto independente de assets externos.
 * A logo da Elih é a oficial (PNG em /public/logos).
 */
export function CoBrand({
  surface = "light",
  compact = false,
  className,
}: {
  surface?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  const onDark = surface === "dark";
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <img
        src="https://res.cloudinary.com/dfwjwo2mz/image/upload/v1784294241/Design_sem_nome_dhswud.png"
        alt={brand.union.short}
        className={cn("w-auto object-contain", compact ? "h-[18px]" : "h-[24px]")}
      />
      <span className={cn("text-lg leading-none", onDark ? "text-white/25" : "text-neutral-300")}>×</span>
      <img
        src="/logos/elih-seguros-wordmark-navy.png"
        alt="Elih Seguros"
        className={cn("w-auto object-contain", compact ? "h-5" : "h-6", onDark && "brightness-0 invert")}
      />
    </span>
  );
}
