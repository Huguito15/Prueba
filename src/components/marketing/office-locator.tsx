"use client";

import { useEffect, useState } from "react";
import { business } from "@/lib/business";
import { getOpenStatus } from "@/lib/opening-hours";

export function OfficeLocator() {
  const [activeCity, setActiveCity] = useState<string>(business.offices[0].city);
  const [status, setStatus] = useState(() =>
    getOpenStatus(business.hours.schedule, business.hours.timeZone)
  );

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(business.hours.schedule, business.hours.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  const office = business.offices.find((o) => o.city === activeCity) ?? business.offices[0];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(office.mapQuery)}`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2" role="tablist" aria-label="Selecciona una sede">
          {business.offices.map((o) => (
            <button
              key={o.city}
              type="button"
              role="tab"
              aria-selected={o.city === activeCity}
              onClick={() => setActiveCity(o.city)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                o.city === activeCity
                  ? "border-terracotta-deep bg-terracotta-deep text-warm-white"
                  : "border-border hover:bg-surface"
              }`}
            >
              {o.city}
            </button>
          ))}
        </div>
        <span
          className={`ml-auto flex items-center gap-2 text-xs font-medium ${
            status.isOpen ? "text-olive" : "text-text-muted"
          }`}
        >
          <span aria-hidden className={`h-2 w-2 rounded-full ${status.isOpen ? "bg-olive" : "bg-stone"}`} />
          {status.label}
        </span>
      </div>

      <div className="mt-4 overflow-hidden rounded-sm border border-border">
        <iframe
          key={office.city}
          title={`Mapa de la oficina de AUREA Habitat en ${office.city}`}
          src={mapSrc}
          className="h-72 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-medium">{office.city}</p>
          <p className="text-sm text-text-muted">
            {office.address}, {office.postalCode}
          </p>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-sm border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-surface"
        >
          Cómo llegar →
        </a>
      </div>
    </div>
  );
}
