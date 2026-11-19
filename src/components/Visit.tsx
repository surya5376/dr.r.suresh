import type { ReactNode } from "react";
import { Button } from "@/components/Button";
import { Container, Grid } from "@/components/Container";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { MapEmbed } from "@/components/MapEmbed";
import { Section } from "@/components/Section";
import {
  clinicMapsQuery,
  directions,
  fill,
  formatTime,
  hasPlaceholder,
  isSupplied,
  openingWeek,
  phoneDisplay,
  phoneHref,
  site,
  visit,
  whatsappHref,
} from "@/lib/content";
import { pendingOutline, reviewMode, shows } from "@/lib/review";

const label = "text-[0.8125rem] leading-tight font-medium tracking-[0.14em] text-teal uppercase";

/** Wraps an unconfirmed fact: outlined with a note in review mode, plain otherwise. */
function Pending({ pending, children }: { pending: boolean; children: ReactNode }) {
  if (!pending || !reviewMode) return <>{children}</>;
  return (
    <div className={pendingOutline}>
      {children}
      <p className="mt-1 text-[0.75rem] text-ink/75">{visit.pendingNote}</p>
    </div>
  );
}

export function Visit() {
  const { address, hours } = site;

  // Pending: awaiting confirmation, shown plainly outside review mode. Missing: nothing to show yet.
  const addressPending = !address.verified;
  const landmarkPending = hasPlaceholder(address.landmark);
  const hoursPending = !hours.confirmed;
  const hoursSupplied = hours.confirmed && openingWeek.some((d) => d.sessions.length > 0);
  const callHref = phoneHref();
  const whatsappLink = whatsappHref(visit.contact.whatsappMessage);
  const contactPending = callHref === null || whatsappLink === null;
  const { href: directionsHref, pending: directionsPending } = directions();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(clinicMapsQuery())}&output=embed`;
  const hasAddress = address.lines.length > 0;

  const visible = {
    address: hasAddress,
    landmark: isSupplied(address.landmark) || (reviewMode && address.landmark.trim() !== ""),
    parking: isSupplied(address.parking),
    hoursTable: shows(hoursSupplied),
    contact: shows(!contactPending),
    map: hasAddress,
    directions: hasAddress,
  };
  if (!Object.values(visible).some(Boolean)) return null;

  return (
    // No fade-in: a section waiting to fade in stays invisible until the page's scripts load, which on a
    // slow phone connection hid the map.
    <Section divider reveal={false} id="map" aria-labelledby="visit-title">
      <Container>
        {/*
          Phones: details, map, then directions, in reading order.
          Desktop: details and directions in columns 1–5, the map in 7–12 beside them.
        */}
        <Grid className="gap-y-5 lg:grid-rows-[auto_1fr] lg:gap-y-4">
          <div className="col-span-full space-y-5 lg:col-span-5">
            <h2 id="visit-title" className="text-h2 font-medium">
              {visit.heading}
            </h2>

            {(visible.address || visible.landmark || visible.parking) && (
              <div className="space-y-2">
                {visible.address && (
                  <Pending pending={addressPending}>
                    <p className={label}>{visit.addressLabel}</p>
                    <address className="mt-1 not-italic">
                      <span className="block font-medium">{site.clinicName}</span>
                      {address.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </Pending>
                )}
                {visible.landmark && (
                  <Pending pending={landmarkPending}>
                    <p className="text-small text-ink/80">
                      {visit.landmarkLabel}: {address.landmark}
                    </p>
                  </Pending>
                )}
                {visible.parking && (
                  <p className="text-small text-ink/80">
                    {visit.parkingLabel}: {address.parking}
                  </p>
                )}
              </div>
            )}

            {visible.hoursTable ? (
              <Pending pending={hoursPending}>
                <table className="w-full max-w-[26rem] border-collapse text-left">
                  <caption className={`${label} pb-1 text-left`}>{visit.hours.title}</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">{visit.hours.dayHeader}</th>
                      <th scope="col">{visit.hours.timesHeader}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {openingWeek.map(({ day, sessions }) => (
                      <tr key={day} className="border-b border-ink/10 align-top">
                        <th scope="row" className="py-1 pr-3 font-medium">
                          {day}
                        </th>
                        <td className="py-1 text-right tabular-nums">
                          {sessions.length > 0 ? (
                            sessions.map((s) => (
                              <span key={s.opens} className="block">
                                {formatTime(s.opens)} to {formatTime(s.closes)}
                              </span>
                            ))
                          ) : (
                            <span className="text-ink/75">
                              {/* "Closed" only once the clinic has confirmed the week. */}
                              {hoursPending ? visit.hours.notSupplied : visit.hours.closed}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Pending>
            ) : (
              // Hours not supplied: one line, and the call button follows straight after.
              <div>
                <p className={label}>{visit.hours.title}</p>
                <p className="mt-1">{visit.hours.fallback}</p>
              </div>
            )}

            {visible.contact && (
              <Pending pending={contactPending}>
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                  <Button variant="secondary" size="lg" href={callHref ?? "/#map"} className="w-full sm:w-auto">
                    <PhoneIcon className="size-2.5" />
                    {fill(visit.contact.call, { phone: phoneDisplay })}
                  </Button>
                  <Button variant="outline" size="lg" href={whatsappLink ?? "/#map"} className="w-full sm:w-auto">
                    <WhatsAppIcon className="size-2.5" />
                    {visit.contact.whatsapp}
                  </Button>
                </div>
              </Pending>
            )}
          </div>

          {visible.map && (
            <div className="col-span-full lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-start">
              <Pending pending={addressPending}>
                <MapEmbed
                  src={mapSrc}
                  title={visit.map.title}
                  openHref={directionsHref}
                  openLabel={visit.map.open}
                  newTab={visit.directions.newTab}
                />
              </Pending>
            </div>
          )}

          {visible.directions && (
            <div className="col-span-full lg:col-span-5 lg:row-start-2 lg:self-start">
              <Pending pending={directionsPending}>
                <Button size="lg" href={directionsHref} newTab={visit.directions.newTab} className="w-full sm:w-auto">
                  {visit.directions.label}
                </Button>
              </Pending>
            </div>
          )}
        </Grid>
      </Container>
    </Section>
  );
}
