"use client";

import { useSearchParams } from "next/navigation";
import { AccountLinks } from "@/components/account-links";
import { useState } from "react";
import { CalendarDays, CircleCheck } from "lucide-react";
import { cancelBooking, getDemoState, updateDemo, useDemoState } from "@/demo/local-state";
import { addDays, dateLabel, mxn, overlaps, quote, timesFor, today, upcomingDates } from "@/domain/booking";
import { business } from "@/domain/config";
import type { Booking, Profile } from "@/domain/types";

export function BookingPanel({ person, referenceTime }: { person: Profile; referenceTime: string }) {
  const query = useSearchParams();
  const initial = person.services.find((item) => item.id === query.get("servicio")) ?? person.services[0];
  const initialRate = initial.options.find((item) => item.minutes === Number(query.get("duracion"))) ?? initial.options[0];
  const origin = query.get("desde");
  const proposed = origin?.startsWith("/explorar?") ? new URLSearchParams(origin.split("?")[1]).get("fecha") : null;
  const [serviceId, setService] = useState(initial.id);
  const [duration, setDuration] = useState(initialRate.minutes);
  const [date, setDate] = useState(proposed && timesFor(person, proposed, initialRate.minutes, new Date(referenceTime)).length ? proposed : "");
  const [time, setTime] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const { bookings } = useDemoState();
  const service = person.services.find((item) => item.id === serviceId) ?? person.services[0];
  const option = service.options.find((item) => item.minutes === duration) ?? service.options[0];
  const amounts = quote(option.price);
  const now = new Date(referenceTime);
  const start = today(now);
  const personBookings = bookings.filter((item) => item.slug === person.slug && item.status === "solicitada");

  function availableTimes(selectedDate: string, clock: Date, existing = personBookings) {
    return timesFor(person, selectedDate, option.minutes, clock)
      .filter((slot) => !existing.some((item) => item.date === selectedDate && overlaps(slot, option.minutes, item.time, item.minutes)));
  }

  const times = date ? availableTimes(date, now) : [];

  function confirm() {
    setConfirmation("");
    setError("");
    const pending = getDemoState().bookings.filter((item) => item.slug === person.slug && item.status === "solicitada");
    if (!availableTimes(date, new Date(), pending).includes(time)) {
      setError("Ese horario ya no está disponible. Selecciona otro.");
      setTime("");
      return;
    }
    const record: Booking = {
      id: crypto.randomUUID(), slug: person.slug, service: service.name, date, time,
      minutes: option.minutes, status: "solicitada", amounts,
    };
    updateDemo((state) => ({ ...state, bookings: [record, ...state.bookings] }));
    setTime("");
    setConfirmation("Solicitud guardada en este navegador. No se realizará ningún cobro ni encuentro real.");
  }

  function selectDate(value: string) {
    setDate(value);
    setTime("");
    setError("");
  }

  return (
    <section id="reservar" className="booking-panel" aria-labelledby="booking-title" tabIndex={-1}>
      <div className="booking-heading"><CalendarDays size={23} aria-hidden="true" /><h2 id="booking-title">Solicita un plan</h2></div>
      <p className="muted">{service.mode === "virtual" ? "En línea" : "Lugar público"} · {option.minutes} min · {mxn(option.price)} MXN</p>
      <form onSubmit={(event) => { event.preventDefault(); confirm(); }}>
        <label>Experiencia<select name="experiencia" value={serviceId} onChange={(event) => {
          const next = person.services.find((item) => item.id === event.target.value);
          if (!next) return;
          setService(next.id); setDuration(next.options[0].minutes); setTime(""); setError("");
        }}>
          {person.services.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        <label>Duración<select name="duracion" value={option.minutes} onChange={(event) => { setDuration(Number(event.target.value)); setTime(""); setError(""); }}>
          {service.options.map((item) => <option key={item.minutes} value={item.minutes}>{item.minutes} min · {mxn(item.price)} MXN</option>)}
        </select></label>
        <label>Fecha<input type="date" name="fecha-reserva" min={start} max={addDays(start, business.bookingWindowDays)} value={date} required onChange={(event) => selectDate(event.target.value)} /></label>
        <div className="date-suggestions" aria-label="Próximas fechas ilustrativas">
          {upcomingDates(person, option.minutes, now).filter((day) => availableTimes(day, now).length > 0).slice(0, 3).map((day) =>
            <button type="button" key={day} aria-pressed={day === date} onClick={() => selectDate(day)}>{dateLabel(day)}</button>)}
        </div>
        <label>Horario (Centro de México)<select name="horario" value={time} required disabled={!times.length} onChange={(event) => setTime(event.target.value)}>
          <option value="">{date && !times.length ? "Sin horarios para esta fecha" : "Elige un horario"}</option>
          {times.map((item) => <option key={item} value={item}>{item}</option>)}
        </select></label>
        <dl className="booking-totals">
          <div><dt>Servicio · {option.minutes} min</dt><dd>{mxn(amounts.service)}</dd></div>
          <div><dt>Gastos acordados</dt><dd>{mxn(amounts.extras)}</dd></div>
          <div className="total"><dt>Total</dt><dd>{mxn(amounts.total)} MXN</dd></div>
        </dl>
        <details className="booking-breakdown"><summary>Ver desglose del servicio</summary>
          <dl><div><dt>Comisión de ¿Vamos?</dt><dd>{mxn(amounts.commission)}</dd></div>
          <div><dt>Ingreso del perfil</dt><dd>{mxn(amounts.hostIncome)}</dd></div></dl>
        </details>
        <p className="booking-warning">Acceso anticipado. Solo guardarás un ejemplo en este navegador. No habrá cobro ni encuentro real.</p>
        <button className="button" type="submit" disabled={!time}>Guardar solicitud</button>
      </form>
      <AccountLinks origin={"/perfil/" + person.slug + (query.size ? "?" + query : "") + "#reservar"} />
      {error && <p className="error" role="alert">{error}</p>}
      {confirmation && <p className="notice" role="status"><CircleCheck size={18} aria-hidden="true" />{confirmation}</p>}
      {personBookings.length > 0 && <div className="local-bookings">
        <h3>Solicitudes guardadas</h3>
        <ul>{personBookings.map((booking) => <li key={booking.id}>
          <span>{booking.service}<small>{dateLabel(booking.date)} · {booking.time}</small></span>
          <button type="button" className="text-button" aria-label={"Cancelar " + booking.service + " del " + dateLabel(booking.date) + " a las " + booking.time}
            onClick={() => {
              cancelBooking(booking.id);
              setConfirmation("Solicitud cancelada.");
            }}>Cancelar</button>
        </li>)}</ul>
      </div>}
    </section>
  );
}
