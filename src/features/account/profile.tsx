import { Check, ShieldCheck } from "lucide-react";
import { cities, categories } from "@/domain/config";
import { modalities, suggestedOffer, toggle, type Draft } from "@/domain/onboarding";
import type { Mode } from "@/domain/types";

export type DraftProps = { data: Draft; patch: (part: Partial<Draft>) => void };

export function PublicName({ data, patch }: DraftProps) {
  return <label className="account-field">Nombre público
    <input value={data.name} placeholder="Ej. Dani" required maxLength={42} onChange={(e) => patch({ name: e.target.value })} />
  </label>;
}

export function City({ data, patch }: DraftProps) {
  return <label className="account-field">Ciudad
    <select value={data.city} onChange={(e) => patch({ city: e.target.value })}>
      <option value="">Elige una ciudad</option>
      {cities.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
    </select>
  </label>;
}

export function ProfileFields({ host, onboarding = false, ...props }: DraftProps & { host: boolean; onboarding?: boolean }) {
  const { data, patch } = props;
  function changeMode(mode: Mode) {
    const modes = toggle(data.modes, mode);
    const rates = { ...data.rates };
    for (const id of Object.keys(rates)) {
      if (modes.length && !modes.includes(rates[id].mode)) rates[id] = { ...rates[id], mode: modes[0] };
    }
    patch({ modes, rates });
  }

  return <>
    {onboarding ? <div className="account-pair"><PublicName {...props} /><City {...props} /></div> : <>
      <p>Usa datos ficticios. Evita incluir direcciones, apellidos o información de contacto.</p>
      <PublicName {...props} />
    </>}
    <label className="account-field">Presentación personal{!host && " (opcional)"}
      <textarea value={data.intro} rows={onboarding ? 2 : 3} maxLength={300} required={host}
        placeholder="Me encanta descubrir lugares nuevos y practicar idiomas." onChange={(e) => patch({ intro: e.target.value })} />
    </label>
    {host && <>
      {!onboarding && <City {...props} />}
      <div className="account-pair">
        <label className="account-field">Intereses<input required maxLength={100} placeholder="Cine, arte" value={data.interests} onChange={(e) => patch({ interests: e.target.value })} /></label>
        <label className="account-field">Idiomas<input required maxLength={100} placeholder="Español, inglés" value={data.languages} onChange={(e) => patch({ languages: e.target.value })} /></label>
      </div>
      <fieldset><legend>Modalidades que ofreces</legend>
        <div className="account-pair">{(["presencial", "virtual"] as const).map((mode) =>
          <button type="button" className="choice" key={mode} aria-pressed={data.modes.includes(mode)} onClick={() => changeMode(mode)}>
            {modalities[mode]}{data.modes.includes(mode) && <Check size={18} aria-hidden="true" />}
          </button>)}
        </div>
      </fieldset>
    </>}
  </>;
}

export function Plans({ data, patch, host }: DraftProps & { host: boolean }) {
  function change(id: string) {
    const plans = toggle(data.plans, id);
    const rates = { ...data.rates };
    if (host && !rates[id]) rates[id] = suggestedOffer(id, data.modes);
    patch({ plans, rates });
  }

  return <fieldset>
    <legend>{host ? "Elige una o varias categorías" : "¿Qué planes te interesan?"}</legend>
    <div className="plan-options">{categories.map(({ id, label, description, icon: Icon }) => {
      const selected = data.plans.includes(id);
      return <button type="button" key={id} className="choice" aria-pressed={selected} onClick={() => change(id)}>
        <Icon size={20} aria-hidden="true" /><span>{label}<small>{description}</small></span>
        {selected && <Check size={18} aria-hidden="true" />}
      </button>;
    })}</div>
  </fieldset>;
}

export function Identity() {
  return <div className="identity-note">
    <ShieldCheck size={22} aria-hidden="true" />
    <p>Para conversar en privado, ver fotos protegidas o reservar será necesario verificar tu identidad y mayoría de edad. La simulación no te verifica.</p>
  </div>;
}
