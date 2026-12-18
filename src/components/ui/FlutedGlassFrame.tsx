import { cn } from "@/lib/utils";
import type { VisualTheme } from "@/types/cms";

const THEME_GRADIENTS: Record<VisualTheme, string> = {
  terracotta:
    "bg-[radial-gradient(120%_110%_at_12%_18%,#F9B88B_0%,#E97D56_36%,#8DA6EA_74%,#DCE2F8_100%)]",
  cobalt:
    "bg-[radial-gradient(120%_110%_at_18%_14%,#B8C8FF_0%,#4962E4_42%,#F4A78B_82%,#FCE2CE_100%)]",
  lilac:
    "bg-[radial-gradient(120%_110%_at_15%_15%,#E7C6FF_0%,#9E88F3_44%,#9BD4E8_82%,#F4E6D8_100%)]",
  emerald:
    "bg-[radial-gradient(120%_110%_at_14%_16%,#B8EBD0_0%,#38A377_44%,#9EB8F5_84%,#EEF4F0_100%)]",
  amber:
    "bg-[radial-gradient(120%_110%_at_16%_14%,#FDE19A_0%,#E88B58_44%,#C9B2F4_86%,#F6ECE2_100%)]",
  slate:
    "bg-[radial-gradient(120%_110%_at_16%_14%,#D8DCE8_0%,#6B7798_44%,#A9B5D9_82%,#F1EFEA_100%)]",
  charcoal:
    "bg-[radial-gradient(120%_110%_at_16%_14%,#34343B_0%,#1D1D22_45%,#111114_100%)]",
  gold:
    "bg-[radial-gradient(120%_110%_at_14%_16%,#F8E3A3_0%,#D6A33B_44%,#9A6B1C_82%,#66450F_100%)]",
  blue:
    "bg-[radial-gradient(120%_110%_at_16%_14%,#9CC2FF_0%,#2563EB_44%,#1D4ED8_80%,#102A71_100%)]",
  orange:
    "bg-[radial-gradient(120%_110%_at_16%_14%,#FFB07A_0%,#F2552C_44%,#C93A14_82%,#7D210B_100%)]",
  purple:
    "bg-[radial-gradient(120%_110%_at_16%_14%,#D8B4FE_0%,#7C3AED_45%,#5B21B6_82%,#2E1065_100%)]",
  forest:
    "bg-[radial-gradient(120%_110%_at_16%_14%,#2F6F4E_0%,#15452F_48%,#0A271A_100%)]",
};

interface FlutedGlassFrameProps {
  theme?: VisualTheme;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  padding?: "sm" | "md" | "lg";
  diagonal?: boolean;
}

export function FlutedGlassFrame({
  theme = "terracotta",
  children,
  className,
  innerClassName,
  padding = "md",
  diagonal = false,
}: FlutedGlassFrameProps) {
  const padClass =
    padding === "sm"
      ? "p-4 sm:p-5"
      : padding === "lg"
      ? "p-5 sm:p-8 md:p-11"
      : "p-4 sm:p-6 md:p-8";

  const isDarkFrame = theme === "charcoal" || theme === "forest";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border",
        isDarkFrame ? "border-white/10" : "border-border/70",
        THEME_GRADIENTS[theme],
        padClass,
        className
      )}
    >
      {/* Vertical / Diagonal optical fluted glass ribs */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          diagonal ? "fluted-glass-ribs-diagonal" : "fluted-glass-ribs",
          isDarkFrame ? "opacity-45" : "opacity-85"
        )}
      />
      {/* Subtle top-bottom highlight */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-b",
          isDarkFrame
            ? "from-white/10 via-transparent to-black/25"
            : "from-white/18 via-transparent to-black/10"
        )}
      />

      {/* Frosted glass frame holding the crisp product UI */}
      <div
        className={cn(
          "relative z-10 rounded-xl border backdrop-blur-md p-1.5 sm:p-2 shadow-[0_20px_50px_-15px_rgba(17,17,19,0.28)]",
          isDarkFrame
            ? "border-white/15 bg-white/10"
            : "border-glass bg-white/35",
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
