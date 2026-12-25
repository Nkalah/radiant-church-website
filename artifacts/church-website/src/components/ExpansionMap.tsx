import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { Link } from "wouter";
import { assemblies, type Assembly } from "../pages/assemblies-data";

const locations = [
  { name: "Punjab", x: 28.159, y: 23.981 },
  { name: "Haryana", x: 29.974, y: 29.356 },
  { name: "Uttar Pradesh", x: 43.925, y: 35.889 },
  { name: "Chhattisgarh", x: 46.167, y: 54.731 },
  { name: "Gujarat", x: 17.101, y: 50.263 },
  { name: "Uttarakhand", x: 39.458, y: 26.920 },
  { name: "Himachal Pradesh", x: 33.361, y: 21.671 },
  { name: "Andhra Pradesh", x: 40.368, y: 70.106 },
  { name: "Madhya Pradesh", x: 39.676, y: 45.515 },
];

const assembliesByState = assemblies.reduce<Record<string, Assembly[]>>(
  (grouped, assembly) => {
    const state = assembly.mapLocation.state;
    (grouped[state] ??= []).push(assembly);
    return grouped;
  },
  {},
);

function getStateTarget(target: EventTarget | null) {
  if (
    typeof target !== "object" ||
    target === null ||
    !("closest" in target) ||
    typeof target.closest !== "function"
  ) {
    return null;
  }

  return target.closest("[data-state]") as (HTMLElement | SVGElement) | null;
}

interface AssemblyCardProps {
  assembly: Assembly;
  expanded: boolean;
}

function AssemblyCard({ assembly, expanded }: AssemblyCardProps) {
  return (
    <div className="border-t border-afm-navy/10 pt-4 first:border-0 first:pt-0">
      <h4 className="font-display text-lg font-semibold text-afm-navy">
        {assembly.name}
      </h4>
      <p className="mt-2 flex items-center gap-2 text-sm text-afm-navy/70">
        <MapPin aria-hidden="true" size={15} className="shrink-0 text-afm-red" />
        {assembly.mapLocation.city}
      </p>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-afm-navy/70">
        {assembly.description}
      </p>

      {assembly.leaders.length > 0 && (
        <div className="mt-4 flex items-start gap-2 text-sm text-afm-navy/75">
          <Users aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-afm-red" />
          <p>
            <span className="font-semibold text-afm-navy">Church leaders: </span>
            {assembly.leaders.map((leader) => leader.name.trim()).join(", ")}
          </p>
        </div>
      )}

      {assembly.serviceTimes.length > 0 && (
        <div className="mt-4 flex items-start gap-2 text-sm text-afm-navy/75">
          <Clock aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-afm-red" />
          <ul className="space-y-1">
            {assembly.serviceTimes.map((service) => (
              <li key={`${service.day}-${service.name}`}>
                <span className="font-semibold text-afm-navy">{service.day}: </span>
                {service.name} · {service.time}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link
        href={`/assemblies/${assembly.slug}`}
        tabIndex={expanded ? 0 : -1}
        aria-hidden={!expanded}
        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm bg-afm-navy px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-afm-white transition-colors hover:bg-afm-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-afm-gold"
      >
        Explore Church Assembly
        <ArrowRight aria-hidden="true" size={15} />
      </Link>
    </div>
  );
}

export function ExpansionMap() {
  const mapRef = useRef<HTMLObjectElement>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [focusedState, setFocusedState] = useState<string | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const activeState = hoveredState ?? focusedState ?? selectedState;

  useEffect(() => {
    if (!mapLoaded) return;

    const svg = mapRef.current?.contentDocument?.querySelector("svg");
    if (!svg) return;

    const getInteractiveState = (target: EventTarget | null) => {
      const stateTarget = getStateTarget(target);
      return stateTarget?.dataset.mapSelect === "true" ? stateTarget : null;
    };

    const handleMapPointerOver = (event: globalThis.PointerEvent) => {
      const target = getInteractiveState(event.target);
      const previousTarget = getInteractiveState(event.relatedTarget);
      if (target?.dataset.state && target.dataset.state !== previousTarget?.dataset.state) {
        setHoveredState(target.dataset.state);
      }
    };
    const handleMapPointerOut = (event: globalThis.PointerEvent) => {
      const target = getInteractiveState(event.target);
      const nextTarget = getInteractiveState(event.relatedTarget);
      if (target?.dataset.state && target.dataset.state !== nextTarget?.dataset.state) {
        setHoveredState(nextTarget?.dataset.state ?? null);
      }
    };
    const handleMapClick = (event: MouseEvent) => {
      const target = getInteractiveState(event.target);
      const state = target?.dataset.state;
      if (state) setSelectedState((current) => (current === state ? null : state));
    };
    const handleMapKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = getInteractiveState(event.target);
      const state = target?.dataset.state;
      if (!state) return;

      event.preventDefault();
      setSelectedState((current) => (current === state ? null : state));
    };
    const handleMapFocusIn = (event: globalThis.FocusEvent) => {
      setFocusedState(getInteractiveState(event.target)?.dataset.state ?? null);
    };
    const handleMapFocusOut = (event: globalThis.FocusEvent) => {
      setFocusedState(
        getInteractiveState(event.relatedTarget)?.dataset.state ?? null,
      );
    };

    svg.addEventListener("pointerover", handleMapPointerOver);
    svg.addEventListener("pointerout", handleMapPointerOut);
    svg.addEventListener("click", handleMapClick);
    svg.addEventListener("keydown", handleMapKeyDown);
    svg.addEventListener("focusin", handleMapFocusIn);
    svg.addEventListener("focusout", handleMapFocusOut);

    return () => {
      svg.removeEventListener("pointerover", handleMapPointerOver);
      svg.removeEventListener("pointerout", handleMapPointerOut);
      svg.removeEventListener("click", handleMapClick);
      svg.removeEventListener("keydown", handleMapKeyDown);
      svg.removeEventListener("focusin", handleMapFocusIn);
      svg.removeEventListener("focusout", handleMapFocusOut);
    };
  }, [mapLoaded]);

  useEffect(() => {
    const mapDocument = mapRef.current?.contentDocument;
    const stateGroups =
      mapDocument?.querySelectorAll<SVGGElement>(
        "[data-map-select='true']",
      );
    stateGroups?.forEach((group) => {
      const state = group.dataset.state;
      group.dataset.active = String(state === activeState);
      group.setAttribute("aria-pressed", String(state === selectedState));
    });

    const mapMarkers =
      mapDocument?.querySelectorAll<SVGGElement>(
        "[data-map-marker='true']",
      );
    mapMarkers?.forEach((marker) => {
      marker.dataset.active = String(marker.dataset.state === activeState);
    });
  }, [activeState, selectedState]);

  function handlePointerOver(event: PointerEvent<HTMLElement>) {
    const target = getStateTarget(event.target);
    if (!target?.dataset.state) return;

    const previousTarget = getStateTarget(event.relatedTarget);
    if (previousTarget?.dataset.state !== target.dataset.state) {
      setHoveredState(target.dataset.state);
    }
  }

  function handleFocus(event: FocusEvent<HTMLElement>) {
    setFocusedState(getStateTarget(event.target)?.dataset.state ?? null);
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    setFocusedState(getStateTarget(event.relatedTarget)?.dataset.state ?? null);
  }

  function handleMapKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;
    const target = getStateTarget(event.target);
    if (target?.dataset.mapSelect !== "true" || !target.dataset.state) return;

    event.preventDefault();
    const state = target.dataset.state;
    setSelectedState((current) => (current === state ? null : state));
  }

  function toggleState(state: string) {
    setSelectedState((current) => (current === state ? null : state));
  }

  return (
    <section
      id="afm-expansion"
      className="border-t border-afm-navy/10 bg-afm-off-white px-5 py-16 sm:px-6 md:py-20"
      onPointerOver={handlePointerOver}
      onPointerLeave={() => setHoveredState(null)}
      onFocusCapture={handleFocus}
      onBlurCapture={handleBlur}
      onKeyDown={handleMapKeyDown}
      onClick={(event) => {
        const target = getStateTarget(event.target);
        if (target?.dataset.mapSelect === "true" && target.dataset.state) {
          toggleState(target.dataset.state);
        }
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-afm-red">
            AFM Expansion
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-afm-navy sm:text-4xl md:text-5xl">
            Growing across India
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-afm-navy/70 sm:text-lg">
            Established Across India&apos;s Our church assemblies are established across multiple states of India, including Punjab, Haryana, Uttar Pradesh, Gujarat, Andhra Pradesh, Chhattisgarh and beyond. Through our local assemblies, we remain committed to worship, fellowship, soul-winning and discipleship.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:mt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="rounded-2xl border border-afm-navy/10 bg-white p-3 shadow-sm sm:p-6">
            <div
              id="afm-expansion-map"
              data-active-state={activeState ?? ""}
              className="relative mx-auto aspect-[640/680] w-full max-w-[540px]"
            >
              <object
                ref={mapRef}
                data="/india-afm-expansion-map.svg"
                type="image/svg+xml"
                aria-label="Interactive map of AFM India states"
                title="Interactive map of AFM India states"
                onLoad={() => setMapLoaded(true)}
                className="absolute inset-0 h-full w-full"
              >
                <p className="sr-only">
                  Interactive state map is unavailable. Use the state list to
                  explore AFM church assemblies.
                </p>
              </object>
              <div className="absolute inset-0">
                {locations.map((location) => {
                  const isActive = location.name === activeState;
                  return (
                    <button
                      key={location.name}
                      type="button"
                      data-state={location.name}
                      data-highlighted="true"
                      data-map-select="true"
                      aria-label={`Select ${location.name}`}
                      aria-pressed={selectedState === location.name}
                      className={`absolute z-10 flex aspect-square w-[4.7%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-afm-gold bg-white object-cover shadow-md transition duration-200 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-afm-red ${
                        isActive ? "scale-110 shadow-lg" : "hover:scale-105"
                      }`}
                      style={{ left: `${location.x}%`, top: `${location.y}%` }}
                    >
                      <img
                        src="/afm-carousel-logo.png"
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full rounded-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-afm-navy/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-afm-red">
                Our presence
              </p>
              <h3 className="mt-2 text-2xl font-bold text-afm-navy sm:text-3xl">
                Church assemblies
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-afm-navy/65">
                Select a highlighted state to explore its AFM church
                information.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {locations.map((location) => {
                const stateAssemblies = assembliesByState[location.name] ?? [];
                const isExpanded = activeState === location.name;

                return (
                  <li
                    key={location.name}
                    data-state={location.name}
                    className={`rounded-xl border transition-[border-color,background-color,box-shadow] duration-200 motion-reduce:transition-none ${
                      isExpanded
                        ? "border-afm-gold/70 bg-afm-off-white/80 shadow-md"
                        : "border-afm-navy/10 bg-afm-off-white/50 hover:border-afm-navy/25"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`assembly-info-${location.name
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                      onClick={() => toggleState(location.name)}
                      className="flex min-h-14 w-full items-center gap-3 rounded-xl px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-afm-red"
                    >
                      <img
                        src="/afm-carousel-logo.png"
                        alt=""
                        aria-hidden="true"
                        className={`h-9 w-9 shrink-0 rounded-full border border-afm-gold/60 object-cover transition-transform duration-200 motion-reduce:transition-none ${
                          isExpanded ? "scale-105" : ""
                        }`}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-afm-navy">
                          {location.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-afm-navy/65">
                          {stateAssemblies.length
                            ? `${stateAssemblies.length} ${
                                stateAssemblies.length === 1
                                  ? "church assembly"
                                  : "church assemblies"
                              }`
                            : "AFM India presence"}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        size={16}
                        className={`shrink-0 text-afm-gold transition-transform duration-200 motion-reduce:transition-none ${
                          isExpanded ? "rotate-90" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={`assembly-info-${location.name
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                      aria-hidden={!isExpanded}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${
                        isExpanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "pointer-events-none grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-5 px-4 pb-5 pl-16">
                          {stateAssemblies.length > 0 ? (
                            stateAssemblies.map((assembly) => (
                              <AssemblyCard
                                key={assembly.id}
                                assembly={assembly}
                                expanded={isExpanded}
                              />
                            ))
                          ) : (
                            <div>
                              <p className="text-sm leading-relaxed text-afm-navy/70">
                                Assembly information for this state has not
                                been added yet. Please contact AFM India for
                                the latest details.
                              </p>
                              <Link
                                href="/contact"
                                tabIndex={isExpanded ? 0 : -1}
                                aria-hidden={!isExpanded}
                                className="mt-4 inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-afm-red underline decoration-afm-gold/70 underline-offset-4 transition-colors hover:text-afm-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-afm-gold"
                              >
                                Contact AFM India about {location.name}
                                <ArrowRight aria-hidden="true" size={15} />
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
