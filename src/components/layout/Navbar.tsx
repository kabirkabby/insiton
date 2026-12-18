"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Code2,
  Cpu,
  Globe,
  Layers,
  LayoutGrid,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { Project, ServiceItem } from "@/types/cms";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";
import { LinkButton } from "@/components/ui/Button";
import { FlutedGlassFrame } from "@/components/ui/FlutedGlassFrame";
import { cn } from "@/lib/utils";

type MenuKey = "services" | "work" | "company" | null;

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const props = { className: "h-4 w-4 text-text-primary", strokeWidth: 1.65 };
  switch (name) {
    case "layers":
      return <Layers {...props} />;
    case "search":
      return <Search {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "code":
      return <Code2 {...props} />;
    case "bar-chart":
      return <BarChart3 {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    default:
      return <LayoutGrid {...props} />;
  }
}

export function Navbar({
  services,
  projects,
  contactEmail,
}: {
  services: ServiceItem[];
  projects: Project[];
  contactEmail: string;
}) {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  function handleEnter(key: MenuKey) {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenMenu(key);
  }

  function handleLeave() {
    closeTimeout.current = setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  }

  const featuredProjects = projects.slice(0, 4);
  const spotlight =
    projects.find((p) => p.slug === "aurex-privy-estate") ?? projects[0];

  return (
    <header
      className="sticky top-0 z-40 border-b border-border/80 bg-bg/92 backdrop-blur-md"
      onMouseLeave={handleLeave}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <BrandMark />

        {/* Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1"
        >
          <div onMouseEnter={() => handleEnter("services")}>
            <Link
              href="/services"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-nav transition-colors",
                openMenu === "services" || pathname.startsWith("/services")
                  ? "text-text-primary bg-surface-muted/70"
                  : "text-text-body hover:text-text-primary"
              )}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-150",
                  openMenu === "services" && "rotate-180"
                )}
              />
            </Link>
          </div>

          <div onMouseEnter={() => handleEnter("work")}>
            <Link
              href="/work"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-nav transition-colors",
                openMenu === "work" || pathname.startsWith("/work")
                  ? "text-text-primary bg-surface-muted/70"
                  : "text-text-body hover:text-text-primary"
              )}
            >
              Work
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-150",
                  openMenu === "work" && "rotate-180"
                )}
              />
            </Link>
          </div>

          <div onMouseEnter={() => handleEnter("company")}>
            <Link
              href="/about"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-nav transition-colors",
                openMenu === "company" ||
                  pathname.startsWith("/about") ||
                  pathname.startsWith("/journal")
                  ? "text-text-primary bg-surface-muted/70"
                  : "text-text-body hover:text-text-primary"
              )}
            >
              Company
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-150",
                  openMenu === "company" && "rotate-180"
                )}
              />
            </Link>
          </div>

          <div onMouseEnter={() => handleEnter(null)}>
            <Link
              href="/about"
              className={cn(
                "inline-flex items-center rounded-lg px-3 py-2 text-nav transition-colors",
                pathname === "/about"
                  ? "text-text-primary bg-surface-muted/70"
                  : "text-text-body hover:text-text-primary"
              )}
            >
              About
            </Link>
          </div>
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden lg:flex items-center gap-2.5">
          <ThemeToggle />
          <LinkButton href="/contact" variant="secondary" size="sm">
            Contact
          </LinkButton>
          <LinkButton href="/contact" variant="primary" size="sm">
            Book a call
          </LinkButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-text-primary hover:bg-surface-muted transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <>
                <X className="h-4 w-4" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu Panel */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            key={openMenu}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => handleEnter(openMenu)}
            className="hidden lg:block absolute left-0 right-0 top-full border-b border-border bg-surface shadow-[0_24px_48px_-16px_rgba(17,17,19,0.14)]"
          >
            <div className="mx-auto max-w-[1200px] px-8 py-6">
              {openMenu === "services" && (
                <div className="grid grid-cols-[1.6fr_0.9fr] gap-8">
                  <div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="group flex items-start gap-3 rounded-xl p-3 hover:bg-surface-muted transition-colors"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg group-hover:border-border-strong">
                            <ServiceIcon name={service.iconName} />
                          </span>
                          <div>
                            <div className="text-label group-hover:text-accent transition-colors">
                              {service.title}
                            </div>
                            <div className="text-caption line-clamp-1 mt-0.5">
                              {service.shortSummary}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex items-center gap-6 text-sm font-medium">
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 text-text-primary hover:text-accent transition-colors"
                      >
                        All services <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/work"
                        className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-primary transition-colors"
                      >
                        See our work <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-surface-muted p-5 flex flex-col justify-between">
                    <div>
                      <div className="text-caption font-medium text-accent mb-1">
                        Discovery Call
                      </div>
                      <div className="text-large mb-2">
                        Not sure where to start?
                      </div>
                      <p className="text-small">
                        Talk directly with a founding partner for 25 minutes with no sales pitch, just practical scope advice.
                      </p>
                    </div>
                    <LinkButton href="/contact" variant="primary" size="sm" className="mt-4 w-fit">
                      Book a call
                    </LinkButton>
                  </div>
                </div>
              )}

              {openMenu === "work" && (
                <div className="grid grid-cols-[1.45fr_1fr] gap-8">
                  <div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {featuredProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/work/${project.slug}`}
                          className="group rounded-xl border border-transparent p-3.5 hover:border-border hover:bg-surface-muted transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-label group-hover:text-accent transition-colors">
                              {project.clientName}
                            </span>
                            <span className="shrink-0 whitespace-nowrap rounded-full bg-surface-muted border border-border px-2 py-0.5 text-[11px] text-text-muted">
                              {project.industry}
                            </span>
                          </div>
                          <p className="text-caption line-clamp-2">
                            {project.tagline}
                          </p>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex items-center gap-6 text-sm font-medium">
                      <Link
                        href="/work"
                        className="inline-flex items-center gap-1.5 text-text-primary hover:text-accent transition-colors"
                      >
                        All work <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-primary transition-colors"
                      >
                        Start a project <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {spotlight && (
                    <Link
                      href={`/work/${spotlight.slug}`}
                      className="group rounded-xl border border-border bg-surface-muted p-4 hover:border-border-strong transition-colors flex flex-col justify-between"
                    >
                      <FlutedGlassFrame theme={spotlight.visualTheme} padding="sm" className="mb-3">
                        <div className="rounded bg-surface p-3 text-xs">
                          <div className="font-semibold text-text-primary">
                            {spotlight.clientName} · {spotlight.industry}
                          </div>
                          <div className="text-[11px] text-text-muted mt-0.5">
                            {spotlight.metrics[0]?.value} {spotlight.metrics[0]?.label}
                          </div>
                        </div>
                      </FlutedGlassFrame>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-label group-hover:text-accent transition-colors">
                            Spotlight: {spotlight.clientName}
                          </div>
                          <div className="text-caption">Read full case study</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-text-muted group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
                  )}
                </div>
              )}

              {openMenu === "company" && (
                <div className="grid grid-cols-[1.2fr_1fr] gap-8">
                  <div>
                    <div className="space-y-1.5">
                      <Link
                        href="/about"
                        className="group flex items-center justify-between rounded-xl p-3.5 hover:bg-surface-muted transition-colors"
                      >
                        <div>
                          <div className="text-label group-hover:text-accent transition-colors">
                            About
                          </div>
                          <div className="text-caption">
                            75+ products designed, engineered, and launched over 5 years.
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                      <Link
                        href="/journal"
                        className="group flex items-center justify-between rounded-xl p-3.5 hover:bg-surface-muted transition-colors"
                      >
                        <div>
                          <div className="text-label group-hover:text-accent transition-colors">
                            Journal
                          </div>
                          <div className="text-caption">
                            Notes on research, design systems, and shipping.
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                      <Link
                        href="/contact"
                        className="group flex items-center justify-between rounded-xl p-3.5 hover:bg-surface-muted transition-colors"
                      >
                        <div>
                          <div className="text-label group-hover:text-accent transition-colors">
                            Contact
                          </div>
                          <div className="text-caption">
                            Tell us about your product and timeline.
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex items-center gap-6 text-sm font-medium">
                      <Link
                        href="/about#team"
                        className="inline-flex items-center gap-1.5 text-text-primary hover:text-accent transition-colors"
                      >
                        Meet the team <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  <Link
                    href="/about"
                    className="group rounded-xl border border-border bg-surface-muted p-4 hover:border-border-strong transition-colors"
                  >
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                        <Image
                          src="/images/studio-1.jpg"
                          alt="Insiton studio workspace"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                        <Image
                          src="/images/studio-2.jpg"
                          alt="Designers collaborating at Insiton"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-label group-hover:text-accent transition-colors">
                          Inside the studio
                        </div>
                        <div className="text-caption">
                          New Delhi · Working worldwide
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-text-muted group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Width Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-border bg-bg"
          >
            <nav aria-label="Mobile" className="px-5 py-4">
              <div className="divide-y divide-border">
                {[
                  { label: "Home", href: "/" },
                  { label: "Work", href: "/work" },
                  { label: "Services", href: "/services" },
                  { label: "About", href: "/about" },
                  { label: "Journal", href: "/journal" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between py-3.5 font-serif text-[26px] leading-tight tracking-[-0.02em] text-text-primary hover:text-accent transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-text-muted" />
                  </Link>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-border space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-muted">Studio inquiries</span>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-medium text-text-primary hover:text-accent"
                  >
                    {contactEmail}
                  </a>
                </div>
                <LinkButton
                  href="/contact"
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Book a call
                </LinkButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
