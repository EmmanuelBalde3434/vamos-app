import Image from "next/image";
import { Pencil } from "lucide-react";
import { PrivacyVisual } from "@/components/profile-card";
import { mxn, quote } from "@/domain/booking";
import { business, categories, cityName } from "@/domain/config";
import { modalities, privacyOptions, weekdays, type Draft, type Interval, type Offer, type Stage } from "@/domain/onboarding";
import type { Mode, Privacy } from "@/domain/types";
import type { DraftProps } from "./profile";

const title = (id: string) => categories.find((item) => item.id === id)?.label;
const percentage = new Intl.NumberFormat("es-MX", { style: "percent", maximumFractionDigits: 2 }).format(business.commissionRate);

export function Rates({ data, patch }: DraftProps) {
  function update(id: string, change: Partial<Offer>) {
    patch({ rates: { ...data.rates, [id]: { ...data.rates[id], ...change } } });
  }
  return <>
    <p>Define tu precio por servicio en MXN. La comisión se descuenta de ese monto. El ingreso es una estimación.</p>
    {data.plans.map((id) => {
      const offer = data.rates[id];
      const price = Number(offer.price);
      const amounts = price > 0 && Number.isFinite(price) ? quote(price) : null;
      return <fieldset key={id} className="rate-fields">
        <legend>{title(id)}</legend>
        <div className="account-pair">
          <label className="account-field">Servicio<input required maxLength={70} value={offer.name} onChange={(e) => update(id, { name: e.target.value })} /></label>
          <label className="account-field">Modalidad<select value={offer.mode} onChange={(e) => update(id, { mode: e.target.value as Mode })}>
            {data.modes.map((mode) => <option key={mode} value={mode}>{modalities[mode]}</option>)}
          </select></label>
          <label className="account-field">Precio (MXN)<input type="number" min="0.01" step="0.01" inputMode="decimal" placeholder="Ej. 350" required
            value={offer.price} onChange={(e) => update(id, { price: e.target.value })} /></label>
          <label className="account-field">Duración (min)<input type="number" min="1" inputMode="numeric" required value={offer.duration} onChange={(e) => update(id, { duration: e.target.value })} /></label>
        </div>
        <dl className="account-estimate" aria-live="polite">
          <div><dt>Comisión de ¿Vamos? · {percentage}</dt><dd>{amounts ? mxn(amounts.commission) : "—"}</dd></div>
          <div><dt>Ingreso estimado</dt><dd>{amounts ? mxn(amounts.hostIncome) + " MXN" : "—"}</dd></div>
        </dl>
      </fieldset>;
    })}
  </>;
}

export function Weekly({ data, patch }: DraftProps) {
  function update(index: number, change: Partial<Interval>) {
    patch({ weekly: data.weekly.map((day, i) => i === index ? { ...day, ...change } : day) });
  }
  return <>
    <p>Marca los días en que quieres recibir solicitudes y ajusta los horarios. Usamos la hora del Centro de México.</p>
    <div className="weekly-list">{data.weekly.map((day, index) => {
      const label = weekdays[index];
      return <div key={label} className="weekly-row">
        <label><input type="checkbox" checked={day.active} onChange={() => update(index, { active: !day.active })} />{label}</label>
        {day.active ? <div>
          <input type="time" aria-label={label + " inicio"} value={day.start} onChange={(e) => update(index, { start: e.target.value })} />
          <span>a</span>
          <input type="time" aria-label={label + " fin"} value={day.end} onChange={(e) => update(index, { end: e.target.value })} />
        </div> : <span>Sin horario</span>}
      </div>;
    })}</div>
  </>;
}

export function Photos({ data, patch }: DraftProps) {
  return <>
    <p>Elige quién podrá ver tus fotos. Esta vista previa usa únicamente material de demostración.</p>
    <div className="account-preview">
      {data.privacy === "publica" ?
        <Image src="/media/fase-1-2/lucia.webp" alt="Retrato sintético de ejemplo" fill sizes="260px" /> :
        <PrivacyVisual privacy={data.privacy} />}
    </div>
    <fieldset><legend>Nivel de acceso</legend>
      <div className="privacy-options">{(Object.keys(privacyOptions) as Privacy[]).map((id) =>
        <label key={id} className="choice">
          <input type="radio" name="privacidad" value={id} checked={data.privacy === id} onChange={() => patch({ privacy: id })} />
          <span>{privacyOptions[id][0]}<small>{privacyOptions[id][1]}</small></span>
        </label>)}</div>
    </fieldset>
  </>;
}

export function Review({ data, edit }: { data: Draft; edit: (stage: Stage) => void }) {
  const items: [Stage, string[]][] = [
    ["Cuenta", [data.email]],
    ["Perfil público", [data.name + " · " + cityName(data.city), data.intro, "Intereses · " + data.interests,
      "Idiomas · " + data.languages, data.modes.map((mode) => modalities[mode]).join(" y ")]],
    ["Experiencias", [data.plans.map(title).join(", ")]],
    ["Tarifas", data.plans.map((id) => {
      const { name, duration, mode, price } = data.rates[id];
      const amounts = quote(+price);
      return title(id) + " · " + name + " · " + modalities[mode] + " · " + duration + " min · " + mxn(amounts.service) +
        " MXN. Comisión " + mxn(amounts.commission) + ". Ingreso estimado " + mxn(amounts.hostIncome) + " MXN.";
    })],
    ["Disponibilidad", data.weekly.flatMap((day, i) => day.active ? [weekdays[i] + " · " + day.start + " a " + day.end] : [])],
    ["Fotografías", [privacyOptions[data.privacy].join(" · ")]],
  ];
  return <>
    <p className="account-note">La publicación real requerirá verificar tu identidad y mayoría de edad y revisar el perfil. Al finalizar, este borrador se descarta.</p>
    <div className="account-review">{items.map(([label, lines]) => <section key={label}>
      <div><h2>{label}</h2>
        <button className="text-button" type="button" aria-label={"Editar " + label} onClick={() => edit(label)}>
          <Pencil size={15} aria-hidden="true" />Editar
        </button>
      </div>
      {lines.map((line, i) => <p key={i}>{line}</p>)}
    </section>)}</div>
  </>;
}
