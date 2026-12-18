"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import type { TeamMember } from "@/types/cms";
import { cn } from "@/lib/utils";

const RESTING_ANGLES = [-2.6, 2.2, -1.6, 2.5];
const DROP_HEIGHTS_LG = ["lg:h-9", "lg:h-16", "lg:h-11", "lg:h-14"];

const PORTRAIT_BACKDROPS: Record<
  NonNullable<TeamMember["accentTone"]>,
  string
> = {
  lilac: "bg-[#EAE3FA] dark:bg-[#2A2342]",
  cobalt: "bg-[#DFE7FA] dark:bg-[#1F2944]",
  amber: "bg-[#F7E5CE] dark:bg-[#382A1D]",
  emerald: "bg-[#D9EFE4] dark:bg-[#1C3328]",
};

function HangingCard({
  member,
  index,
  externalBump,
  onRippleNeighbors,
}: {
  member: TeamMember;
  index: number;
  externalBump: number;
  onRippleNeighbors: (index: number, direction: number) => void;
}) {
  const prefersReduced = useReducedMotion();
  const baseAngle = RESTING_ANGLES[index % RESTING_ANGLES.length];
  const dropClass = DROP_HEIGHTS_LG[index % DROP_HEIGHTS_LG.length];
  const tone = member.accentTone ?? "lilac";

  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [shimmerPos, setShimmerPos] = useState({ x: 50, y: 35 });

  const didDragRef = useRef(false);
  const angleTarget = useMotionValue(baseAngle);
  const swingAngle = useSpring(angleTarget, {
    stiffness: 190,
    damping: 11,
    mass: 0.9,
  });

  useEffect(() => {
    if (prefersReduced || externalBump === 0) return;
    angleTarget.set(baseAngle + externalBump);
    const t = setTimeout(() => {
      angleTarget.set(baseAngle);
    }, 240);
    return () => clearTimeout(t);
  }, [externalBump, baseAngle, angleTarget, prefersReduced]);

  const badgeCode = `#0${index + 1}`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    setShimmerPos({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
    });
    if (!prefersReduced) {
      const offset = (relX - 0.5) * -7;
      angleTarget.set(baseAngle + offset);
    }
  }

  function handlePointerLeave() {
    setHovered(false);
    angleTarget.set(baseAngle);
  }

  function handleToggleFlip() {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    setFlipped((f) => !f);
    if (!prefersReduced) {
      const dir = index % 2 === 0 ? 1 : -1;
      angleTarget.set(baseAngle + dir * 4.2);
      setTimeout(() => angleTarget.set(baseAngle), 260);
      onRippleNeighbors(index, dir);
    }
  }

  return (
    <div className="relative flex flex-col items-center">
      {/* Hanging Thread + Pin Node */}
      <div className="relative z-10 flex flex-col items-center pointer-events-none">
        <span className="h-2.5 w-2.5 rounded-full border border-border-strong bg-surface shadow-xs" />
        <div
          className={cn(
            "w-[1.5px] bg-border-strong/80 h-6",
            dropClass
          )}
        />
      </div>

      {/* Swinging Badge Assembly */}
      <motion.div
        style={{
          rotate: prefersReduced ? 0 : swingAngle,
          transformOrigin: "top center",
        }}
        drag={prefersReduced ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
        onDragStart={() => {
          didDragRef.current = true;
        }}
        onDrag={(_, info) => {
          if (!prefersReduced) {
            const tilt = Math.max(-10, Math.min(10, -info.offset.x * 0.14));
            angleTarget.set(baseAngle + tilt);
          }
        }}
        onDragEnd={(_, info) => {
          const dir = info.offset.x >= 0 ? 1 : -1;
          angleTarget.set(baseAngle + dir * -4.5);
          onRippleNeighbors(index, dir);
          setTimeout(() => {
            angleTarget.set(baseAngle);
            didDragRef.current = false;
          }, 260);
        }}
        whileHover={prefersReduced ? undefined : { y: -3 }}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative -mt-1 w-full max-w-[272px] select-none cursor-grab active:cursor-grabbing"
      >
        {/* Top Metal Clip / Lanyard Loop */}
        <div
          aria-hidden="true"
          className="mx-auto -mb-2.5 relative z-20 flex h-5 w-8 items-center justify-center rounded-md border border-border-strong bg-surface-muted shadow-xs"
        >
          <span className="h-1.5 w-3.5 rounded-full bg-bg border border-border-strong" />
        </div>

        {/* 3D Flip Viewport */}
        <div style={{ perspective: "1200px" }} className="w-full">
          <motion.div
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={`${member.name}, ${member.role}. Click or press Enter to flip profile card.`}
            onClick={handleToggleFlip}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleToggleFlip();
              }
            }}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={
              prefersReduced
                ? { duration: 0.01 }
                : { type: "spring", stiffness: 260, damping: 22 }
            }
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-full aspect-[3/4.05] rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {/* FRONT FACE */}
            <div
              style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
              className={cn(
                "absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-surface p-4 pt-5 shadow-[0_18px_40px_-20px_rgba(17,17,19,0.22)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] transition-colors",
                flipped && "pointer-events-none"
              )}
            >
              {/* Glossy Hover Shimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
                style={{
                  opacity: hovered ? 1 : 0,
                  background: `radial-gradient(circle 160px at ${shimmerPos.x}% ${shimmerPos.y}%, rgba(255,255,255,0.24), transparent 72%)`,
                }}
              />

              {/* Top Punched Slot + Tag Bar */}
              <div className="space-y-2.5">
                <div className="mx-auto h-2 w-7 rounded-full border border-border bg-bg/90" />
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-text-muted">
                  <span>PEOPLE · STUDIO</span>
                  <span>{badgeCode}</span>
                </div>
              </div>

              {/* Pastel Framed Avatar */}
              <div
                className={cn(
                  "relative aspect-square w-full overflow-hidden rounded-xl border border-border/70",
                  PORTRAIT_BACKDROPS[tone]
                )}
              >
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  unoptimized
                  sizes="260px"
                  className="object-cover pointer-events-none"
                />
              </div>

              {/* Name, Role & View Profile Footer */}
              <div className="space-y-3 pt-1">
                <div>
                  <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-text-primary">
                    {member.name}
                  </h3>
                  <div className="text-xs text-text-muted mt-0.5">
                    {member.role}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-2.5">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-text-muted">
                    VIEW PROFILE
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-text-primary text-on-primary transition-transform group-hover:scale-105">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>

            {/* BACK FACE */}
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className={cn(
                "absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 pt-6 shadow-[0_18px_40px_-20px_rgba(17,17,19,0.22)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)]",
                !flipped && "pointer-events-none"
              )}
            >
              <div className="space-y-4">
                <div className="mx-auto h-2 w-7 rounded-full border border-border bg-bg/90" />
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-text-muted">
                  <span>INSITON · CORE</span>
                  <span>{badgeCode}</span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-text-primary leading-snug">
                    {member.name}
                  </h3>
                  <div className="text-xs font-medium text-accent mt-0.5">
                    {member.role}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-text-body">
                  {member.bio}
                </p>

                {member.specialties && member.specialties.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {member.specialties.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border pt-2.5">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-text-muted">
                  FLIP BACK
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface-muted text-text-primary">
                  <RotateCcw className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export function HangingTeamCards({ team }: { team: TeamMember[] }) {
  const [ripples, setRipples] = useState<number[]>(() => team.map(() => 0));

  function handleRippleNeighbors(idx: number, direction: number) {
    setRipples((prev) =>
      prev.map((_, i) => {
        if (i === idx - 1) return direction * -2.2 + (Math.random() * 0.2 - 0.1);
        if (i === idx + 1) return direction * 2.2 + (Math.random() * 0.2 - 0.1);
        return 0;
      })
    );
  }

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>OUR STUDIO · THE PEOPLE</span>
          </div>
          <h2 className="text-h1 leading-[1.06]">
            Meet the people
            <span className="block text-[#8F84E8] dark:text-[#A89FF5] font-serif italic font-normal">
              behind the work.
            </span>
          </h2>
        </div>

        <div className="max-w-xs space-y-2 lg:text-right">
          <p className="text-small">
            Different minds, shared curiosity. A compact leadership team designing, analysing, engineering, and safeguarding what you ship.
          </p>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            <span>0{team.length} PEOPLE, ONE TEAM</span>
          </div>
        </div>
      </div>

      {/* Clothesline Stage */}
      <div className="relative pt-2">
        {/* Desktop Curved Hanging Wire */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 32"
          preserveAspectRatio="none"
          className="hidden lg:block w-full h-8 text-border-strong pointer-events-none"
        >
          <path
            d="M 48 10 Q 600 30 1152 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        {/* 4-Column Hanging Badge Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:-mt-[22px] items-start">
          {team.map((member, idx) => (
            <HangingCard
              key={member._id}
              member={member}
              index={idx}
              externalBump={ripples[idx] ?? 0}
              onRippleNeighbors={handleRippleNeighbors}
            />
          ))}
        </div>
      </div>

      {/* Subtle Bottom Quirk Cue */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 font-mono text-[10px] tracking-[0.16em] uppercase text-text-muted">
        <span>THE PEOPLE MAKE THE WORK.</span>
        <span>HOVER OR TUG TO SWING · CLICK / TAP TO FLIP</span>
      </div>
    </div>
  );
}
