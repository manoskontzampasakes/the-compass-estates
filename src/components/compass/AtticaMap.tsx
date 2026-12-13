"use client";

import { useMemo, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import {
  atticaGroups,
  atticaMunicipalities,
  atticaViewBox,
  type AtticaGroup,
} from "@/data/attica";
import { Reveal } from "@/components/shared/Reveal";
import { Eyebrow, LineButton } from "@/components/compass/ui";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/utils";

const HQ_ID = "haidari";

const groupNotes: Record<AtticaGroup, string> = {
  dytikos:
    "Εδώ βρίσκεται η έδρα μας, στο Χαϊδάρι. Ο τομέας περιλαμβάνει τους δήμους από το Περιστέρι και το Αιγάλεω ως το Ίλιον και τους Αγίους Αναργύρους.",
  dytiki: "Οι δήμοι δυτικά της έδρας μας, από τη Φυλή και την Ελευσίνα ως τα Μέγαρα.",
  kentrikos: "Ο Δήμος Αθηναίων και οι όμοροι δήμοι, από το Γαλάτσι ως την Ηλιούπολη.",
  voreios: "Οι δήμοι βόρεια του κέντρου, από το Μαρούσι ως την Κηφισιά.",
  notios: "Οι δήμοι του νότιου τομέα, από το Μοσχάτο και την Καλλιθέα ως τη Γλυφάδα.",
  peiraias: "Ο Πειραιάς με τους γειτονικούς του δήμους και τη Σαλαμίνα.",
  anatoliki: "Από τον Ωρωπό και τον Μαραθώνα ως τη Λαυρεωτική, μαζί με τα Μεσόγεια και τη Βάρη-Βούλα-Βουλιαγμένη.",
};

const order: AtticaGroup[] = [
  "dytikos",
  "dytiki",
  "kentrikos",
  "voreios",
  "notios",
  "peiraias",
  "anatoliki",
];

export function AtticaMap() {
  const [active, setActive] = useState<AtticaGroup>("dytikos");
  const [hovered, setHovered] = useState<{ name: string; x: number; y: number } | null>(null);
  const [ref, inView] = useInViewOnce<HTMLDivElement>(0.2);
  const boxRef = useRef<HTMLDivElement>(null);

  const centroids = useMemo(() => {
    const result = {} as Record<AtticaGroup, [number, number]>;
    for (const key of order) {
      const list = atticaMunicipalities.filter((m) => m.group === key && m.id !== "salamina");
      const pool = list.length ? list : atticaMunicipalities.filter((m) => m.group === key);
      const x = pool.reduce((s, m) => s + m.c[0], 0) / pool.length;
      const y = pool.reduce((s, m) => s + m.c[1], 0) / pool.length;
      result[key] = [x, y];
    }
    return result;
  }, []);

  const hq = atticaMunicipalities.find((m) => m.id === HQ_ID)!;
  const activeMunicipalities = atticaMunicipalities.filter((m) => m.group === active);

  const onMove = (event: React.PointerEvent, name: string) => {
    const box = boxRef.current?.getBoundingClientRect();
    if (!box) return;
    setHovered({ name, x: event.clientX - box.left, y: event.clientY - box.top });
  };

  return (
    <section
      id="perioxi"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28 lg:py-32"
      aria-labelledby="perioxi-title"
    >
      <div className="container-site relative grid gap-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
        <div className="order-1 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
          <Reveal>
            <Eyebrow>Προσανατολισμός</Eyebrow>
            <h2
              id="perioxi-title"
              className="h-display mt-5 text-[clamp(2.1rem,3.8vw,3.4rem)] text-mist"
            >
              Αφετηρία το Χαϊδάρι,
              <br />
              πεδίο η Αττική
            </h2>
            <p className="mt-6 max-w-md text-[1.02rem] leading-[1.8] text-mist/75">
              Κάθε πυξίδα χρειάζεται ένα σταθερό σημείο αναφοράς. Το δικό μας
              είναι η έδρα μας στο Χαϊδάρι. Επιλέξτε τον τομέα όπου βρίσκεται
              το ακίνητό σας και πείτε μας τι σκέφτεστε για αυτό.
            </p>
          </Reveal>

        </div>

        <div className="order-3 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
          <Reveal delay={90}>
            <div
              role="tablist"
              aria-label="Τομείς της Αττικής"
              className="flex flex-wrap gap-2 lg:mt-9"
            >
              {order.map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active === key}
                  onClick={() => setActive(key)}
                  onMouseEnter={() => setActive(key)}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 border px-3.5 text-[13px] transition-colors duration-200 lg:h-9",
                    active === key
                      ? "border-gold bg-gold/10 text-gold-light"
                      : "border-white/[0.12] text-mist/70 hover:border-gold/50 hover:text-mist",
                  )}
                >
                  {key === "dytikos" && (
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                  )}
                  {atticaGroups[key]}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              aria-live="polite"
              className="mt-6 min-h-[168px] border-l-2 border-gold/70 bg-night-950/40 px-5 py-4"
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
                {active === "dytikos" ? "Έδρα · Χαϊδάρι" : `Τομέας · ${activeMunicipalities.length} δήμοι`}
              </p>
              <p className="mt-2 text-lg text-mist">{atticaGroups[active]}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist/65">{groupNotes[active]}</p>
              <p className="mt-3 text-xs leading-relaxed text-mist/45">
                {activeMunicipalities.map((m) => m.name).join(" · ")}
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <LineButton
              href="/epikoinonia?service=idioktitis"
              arrow
              className="mt-9 border-gold/70"
            >
              Πείτε μας για το ακίνητό σας
            </LineButton>
          </Reveal>
        </div>

        <div ref={ref} className="relative order-2 -mx-3 sm:mx-0 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div
            ref={boxRef}
            className="relative"
            onPointerLeave={() => setHovered(null)}
          >
            <svg
              viewBox={atticaViewBox}
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="Χάρτης της Αττικής με τους τομείς δραστηριότητας και την έδρα στο Χαϊδάρι"
            >
              <defs>
                <radialGradient id="hq-glow">
                  <stop offset="0" stopColor="#C9A675" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#C9A675" stopOpacity="0" />
                </radialGradient>
                <filter id="land-shadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000" floodOpacity="0.45" />
                </filter>
              </defs>

              <g
                filter="url(#land-shadow)"
                className={cn(
                  "transition-opacity duration-[1200ms] ease-premium",
                  inView ? "opacity-100" : "opacity-0",
                )}
              >
                {atticaMunicipalities.map((m) => {
                  const inGroup = m.group === active;
                  const isHq = m.id === HQ_ID;
                  return (
                    <path
                      key={m.id}
                      d={m.d}
                      onPointerMove={(event) => onMove(event, `${m.name} · ${atticaGroups[m.group]}`)}
                      onClick={() => setActive(m.group)}
                      className={cn(
                        "cursor-pointer stroke-[0.9] transition-[fill,stroke] duration-300",
                        isHq
                          ? "fill-gold/35 stroke-gold"
                          : inGroup
                            ? "fill-gold/[0.16] stroke-gold/60 hover:fill-gold/25"
                            : "fill-[#1a2531] stroke-white/[0.13] hover:fill-[#223142]",
                      )}
                    />
                  );
                })}
              </g>

              <text
                x="760"
                y="330"
                className="fill-mist/45 text-[30px] tracking-[0.5em]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                ΑΤΤΙΚΗ
              </text>

              {/* Sector markers */}
              {order.map((key, index) => {
                if (key === "dytikos") return null;
                const [x, y] = centroids[key];
                const on = active === key;
                return (
                  <g
                    key={key}
                    transform={`translate(${x} ${y})`}
                    className={cn(
                      "cursor-pointer transition-opacity duration-500",
                      inView ? "opacity-100" : "opacity-0",
                    )}
                    style={{ transitionDelay: `${400 + index * 90}ms` }}
                    onClick={() => setActive(key)}
                  >
                    <circle r={on ? 9 : 5} className="fill-gold/90 transition-all duration-300" />
                    <circle r={on ? 22 : 12} className="fill-none stroke-gold/40 transition-all duration-300" />
                  </g>
                );
              })}

              {/* Headquarters pin */}
              <g
                transform={`translate(${hq.c[0]} ${hq.c[1]})`}
                className={cn("transition-opacity duration-700", inView ? "opacity-100" : "opacity-0")}
                style={{ transitionDelay: "300ms" }}
              >
                <circle r="70" fill="url(#hq-glow)" />
                <circle r="16" className="map-pulse fill-none stroke-gold" strokeWidth="1.5" />
                <path
                  d="M0 0 C -14 -18 -16 -26 -16 -32 A 16 16 0 1 1 16 -32 C 16 -26 14 -18 0 0 Z"
                  className="fill-gold"
                />
                <circle cy="-32" r="6" className="fill-night-950" />
                <g transform="translate(26 -46)" className="hq-label">
                  <rect width="168" height="40" className="fill-night-950/90 stroke-gold/50" />
                  <text x="14" y="26" className="fill-mist text-[17px]" style={{ fontFamily: "var(--font-manrope)" }}>
                    Έδρα · Χαϊδάρι
                  </text>
                </g>
              </g>
            </svg>

            {hovered && (
              <div
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[130%] whitespace-nowrap border border-gold/40 bg-night-950/95 px-3 py-1.5 text-xs text-mist shadow-nav"
                style={{ left: hovered.x, top: hovered.y }}
              >
                {hovered.name}
              </div>
            )}
          </div>
          <p className="mt-3 px-3 text-right text-[11px] text-mist/35 sm:px-0">
            Όρια δήμων: geoBoundaries (CC0)
          </p>
        </div>
      </div>
    </section>
  );
}
