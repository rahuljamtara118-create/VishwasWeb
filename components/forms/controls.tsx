"use client";
import { Lock, ShieldCheck } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { CONSENT_TEXT } from "@/lib/validation";
import { RESPONSE_PROMISE } from "@/lib/content";

function useFieldStyle() {
  const p = usePalette();
  return {
    base: {
      padding: "13px 15px", borderRadius: 11, borderWidth: 1, borderStyle: "solid", borderColor: p.hairStrong,
      background: p.cardBg, color: p.ink, fontSize: 14, fontFamily: "inherit", outline: "none", width: "100%",
    } as React.CSSProperties,
    err: { color: p.neg, fontSize: 12, marginTop: 4 } as React.CSSProperties,
    p,
  };
}

export function Input({
  value, onChange, placeholder, error, numeric, type = "text", ariaLabel,
}: { value: string; onChange: (v: string) => void; placeholder: string; error?: string; numeric?: boolean; type?: string; ariaLabel?: string }) {
  const { base, err, p } = useFieldStyle();
  return (
    <div>
      <input
        type={type} value={value} placeholder={placeholder} aria-label={ariaLabel ?? placeholder}
        inputMode={numeric ? "numeric" : undefined}
        onChange={(e) => onChange(numeric ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value)}
        style={{ ...base, borderColor: error ? p.neg : base.borderColor }}
      />
      {error && <div style={err}>{error}</div>}
    </div>
  );
}

export function Select({
  value, onChange, options, placeholder, error, ariaLabel,
}: { value: string; onChange: (v: string) => void; options: string[]; placeholder: string; error?: string; ariaLabel?: string }) {
  const { base, err, p } = useFieldStyle();
  return (
    <div>
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={ariaLabel ?? placeholder}
        style={{ ...base, color: value ? p.ink : p.inkSoft }}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {error && <div style={err}>{error}</div>}
    </div>
  );
}

export function Textarea({
  value, onChange, placeholder, rows = 3, error,
}: { value: string; onChange: (v: string) => void; placeholder: string; rows?: number; error?: string }) {
  const { base, err } = useFieldStyle();
  return (
    <div>
      <textarea value={value} placeholder={placeholder} rows={rows} aria-label={placeholder}
        onChange={(e) => onChange(e.target.value)} style={{ ...base, resize: "none" }} />
      {error && <div style={err}>{error}</div>}
    </div>
  );
}

/** Multi-select pill toggles (e.g. segments traded). */
export function CheckboxGroup({
  value, onChange, options, error, ariaLabel,
}: { value: string[]; onChange: (v: string[]) => void; options: string[]; error?: string; ariaLabel?: string }) {
  const p = usePalette();
  const toggle = (o: string) => onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
  return (
    <div>
      <div role="group" aria-label={ariaLabel} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map((o) => {
          const checked = value.includes(o);
          return (
            <button key={o} type="button" onClick={() => toggle(o)} aria-pressed={checked}
              style={{
                padding: "8px 14px", borderRadius: 100, fontSize: 13, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                border: `1.5px solid ${checked ? p.accent : p.hairStrong}`,
                background: checked ? p.accentSoft : "transparent", color: checked ? p.accent : p.inkSoft,
              }}>
              {o}
            </button>
          );
        })}
      </div>
      {error && <div style={{ color: p.neg, fontSize: 12, marginTop: 6 }}>{error}</div>}
    </div>
  );
}

/** Honeypot — off-screen, not tab-focusable. Real users never fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input value={value} onChange={(e) => onChange(e.target.value)} name="company" tabIndex={-1}
      autoComplete="off" aria-hidden="true"
      style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
  );
}

export function SubmitBtn({ onClick, busy, submitted, label = "Submit securely" }: { onClick: () => void; busy?: boolean; submitted?: boolean; label?: string }) {
  const p = usePalette();
  if (submitted) {
    return (
      <button disabled style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: p.pos, color: "#fff", border: "none", borderRadius: 11, padding: 14, fontSize: 15, fontWeight: 600, cursor: "default" }}>
        <ShieldCheck size={16} /> Thank you — we&apos;ll call you {RESPONSE_PROMISE}
      </button>
    );
  }
  return (
    <button onClick={onClick} disabled={busy}
      style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: p.accent, color: "#fff", border: "none", borderRadius: 11, padding: 14, fontSize: 15, fontWeight: 600, cursor: busy ? "wait" : "pointer", opacity: busy ? 0.7 : 1 }}>
      <Lock size={15} /> {busy ? "Sending…" : label}
    </button>
  );
}

export function SecureNote() {
  const p = usePalette();
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7, textAlign: "center", fontSize: 12.5, color: p.pos, fontWeight: 600 }}>
      <Lock size={13} /> 256-bit TLS encrypted · Your data is safe
    </div>
  );
}

/** DPDP consent — required on every lead form. Renders the exact CONSENT_TEXT
 *  constant (the same string stored with the lead) with Privacy Policy linked. */
export function ConsentCheckbox({
  checked, onChange, error,
}: { checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  const p = usePalette();
  const [before, after] = CONSENT_TEXT.split("Privacy Policy");
  return (
    <div>
      <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", fontSize: 12.5, lineHeight: 1.55, color: p.inkSoft }}>
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)}
          style={{ marginTop: 2, width: 15, height: 15, accentColor: p.accent, flexShrink: 0, cursor: "pointer" }} />
        <span>
          {before}
          <a href="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }} onClick={(e) => e.stopPropagation()}>Privacy Policy</a>
          {after}
        </span>
      </label>
      {error && <div style={{ color: p.neg, fontSize: 12, marginTop: 4 }}>{error}</div>}
    </div>
  );
}

/** Honest failure state: shown when the server could NOT capture the lead
 *  (503) or the request never arrived. Never show a thank-you in that case. */
export function CaptureFailed({ phone }: { phone: string }) {
  const p = usePalette();
  return (
    <div role="alert" style={{ background: "rgba(220,38,38,.07)", border: `1.5px solid ${p.neg}`, borderRadius: 12, padding: "14px 16px", fontSize: 13.5, lineHeight: 1.6, color: p.ink }}>
      <b style={{ color: p.neg }}>Something went wrong on our side and we didn&apos;t capture your details.</b>{" "}
      Please call us on <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} style={{ color: p.accent, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }}>{phone}</a> or{" "}
      <a href={`https://wa.me/${phone.replace(/[^\d]/g, "")}`} target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 700, textDecoration: "none" }}>WhatsApp us</a>
      {" "}— we don&apos;t want to lose you.
    </div>
  );
}
