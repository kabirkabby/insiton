import Image from "next/image";
import { cn } from "@/lib/utils";

const CLIENT_LOGOS = [
  {
    name: "Gulf News",
    src: "/images/logos/gulf-news.png",
    width: 1024,
    height: 138,
    heightClass: "h-5 sm:h-6",
  },
  {
    name: "The Times of India",
    src: "/images/logos/times-of-india.png",
    width: 303,
    height: 117,
    heightClass: "h-8 sm:h-9",
  },
  {
    name: "The Economic Times",
    src: "/images/logos/economic-times.png",
    width: 504,
    height: 90,
    heightClass: "h-5 sm:h-[22px]",
  },
  {
    name: "WWF",
    src: "/images/logos/wwf.png",
    width: 1024,
    height: 1024,
    heightClass: "h-10 sm:h-11",
  },
  {
    name: "Ministry of Environment, Forest and Climate Change, Government of India",
    src: "/images/logos/moefcc.png",
    width: 640,
    height: 169,
    heightClass: "h-9 sm:h-10",
  },
  {
    name: "BeingShe",
    src: "/images/logos/beingshe.png",
    width: 1024,
    height: 336,
    heightClass: "h-7 sm:h-8",
  },
  {
    name: "BikeDilwado",
    src: "/images/logos/bikedilwado.png",
    width: 1423,
    height: 293,
    heightClass: "h-6 sm:h-7",
  },
];

function LogoRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-label={duplicate ? undefined : "Notable clients"}
      aria-hidden={duplicate || undefined}
      className={cn(
        "flex shrink-0 flex-nowrap items-center gap-14 sm:gap-16 lg:gap-20 pr-14 sm:pr-16 lg:pr-20",
        duplicate && "logo-marquee-duplicate"
      )}
    >
      {CLIENT_LOGOS.map((logo) => (
        <li
          key={`${logo.name}-${duplicate ? "dup" : "main"}`}
          className="flex shrink-0 items-center justify-center"
        >
          <Image
            src={logo.src}
            alt={duplicate ? "" : logo.name}
            width={logo.width}
            height={logo.height}
            className={cn(
              "client-logo-img w-auto max-w-none shrink-0 object-contain select-none transition-[opacity,filter] duration-200",
              logo.heightClass
            )}
          />
        </li>
      ))}
    </ul>
  );
}

export function ClientLogoStrip() {
  return (
    <div className="mt-14 pt-10 border-t border-border/80">
      <p className="text-center text-caption uppercase tracking-[0.14em] text-text-muted mb-8">
        Trusted by teams at
      </p>
      <div className="logo-marquee-viewport logo-marquee-mask overflow-hidden w-full">
        <div className="logo-marquee-track items-center">
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>
    </div>
  );
}
