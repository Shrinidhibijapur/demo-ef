import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { bmiReferences } from "../data/services";

type Standard = "asian" | "who";

const bands: Record<Standard, { max: number; label: string; color: string }[]> = {
  // WHO Expert Consultation 2004 / Misra et al. 2009 cut-offs for Asian Indians
  asian: [
    { max: 18.5, label: "Underweight", color: "#8fc1ff" },
    { max: 23, label: "Healthy", color: "#6fe0a8" },
    { max: 25, label: "Overweight", color: "#f5c76e" },
    { max: Infinity, label: "Obese", color: "#ff8a7a" },
  ],
  who: [
    { max: 18.5, label: "Underweight", color: "#8fc1ff" },
    { max: 25, label: "Healthy", color: "#6fe0a8" },
    { max: 30, label: "Overweight", color: "#f5c76e" },
    { max: Infinity, label: "Obese", color: "#ff8a7a" },
  ],
};

const activity = [
  { v: 1.2, label: "Desk job, little exercise" },
  { v: 1.375, label: "Light — 1–3 sessions / week" },
  { v: 1.55, label: "Moderate — 3–5 sessions / week" },
  { v: 1.725, label: "Very active — 6+ sessions / week" },
];

const G_MIN = 15;
const G_MAX = 40;
const pct = (v: number) => ((Math.min(Math.max(v, G_MIN), G_MAX) - G_MIN) / (G_MAX - G_MIN)) * 100;

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (n: number) => void;
}) {
  const id = label.toLowerCase().replace(/\W/g, "");
  return (
    <div className="field">
      <div className="field-top">
        <label htmlFor={id}>{label}</label>
        <span className="val">
          <input
            className="num-input"
            type="number"
            aria-label={`${label} value`}
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const n = parseFloat(e.target.value);
              if (!Number.isNaN(n)) onChange(n);
            }}
          />
          <small>{unit}</small>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ ["--p" as string]: `${((value - min) / (max - min)) * 100}%` }}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}

export default function BMICalculator({ compact = false }: { compact?: boolean }) {
  const [units, setUnits] = useState<"metric" | "imperial">("metric");
  const [std, setStd] = useState<Standard>("asian");
  const [cm, setCm] = useState(172);
  const [kg, setKg] = useState(78);
  const [age, setAge] = useState(32);
  const [sex, setSex] = useState<"male" | "female">("male");
  const [act, setAct] = useState(1.375);

  const r = useMemo(() => {
    const m = cm / 100;
    const bmi = kg / (m * m);
    const band = bands[std].find((b) => bmi < b.max)!;
    const healthyMax = std === "asian" ? 22.9 : 24.9;
    const lo = 18.5 * m * m;
    const hi = healthyMax * m * m;
    const bmr = 10 * kg + 6.25 * cm - 5 * age + (sex === "male" ? 5 : -161);
    const tdee = bmr * act;
    const floor = sex === "male" ? 1500 : 1200;
    const target = Math.max(floor, tdee - 400);
    return { bmi, band, lo, hi, bmr, tdee, target, protein: kg * 1.6 };
  }, [cm, kg, age, sex, act, std]);

  // imperial helpers
  const totalIn = cm / 2.54;
  const ft = Math.floor(totalIn / 12);
  const inch = Math.round(totalIn - ft * 12);
  const lb = Math.round(kg * 2.20462);
  const w = (k: number) => (units === "metric" ? `${k.toFixed(1)} kg` : `${Math.round(k * 2.20462)} lb`);

  return (
    <div className="bmi" id={compact ? undefined : "bmi-tool"}>
      <div className="bmi-form">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "space-between" }}>
          <div className="seg" role="group" aria-label="Units">
            <button className={units === "metric" ? "on" : ""} onClick={() => setUnits("metric")}>
              Metric
            </button>
            <button className={units === "imperial" ? "on" : ""} onClick={() => setUnits("imperial")}>
              Imperial
            </button>
          </div>
          <div className="seg" role="group" aria-label="Sex">
            <button className={sex === "male" ? "on" : ""} onClick={() => setSex("male")}>
              Male
            </button>
            <button className={sex === "female" ? "on" : ""} onClick={() => setSex("female")}>
              Female
            </button>
          </div>
        </div>

        {units === "metric" ? (
          <>
            <Slider label="Height" value={cm} min={130} max={215} unit="cm" onChange={setCm} />
            <Slider label="Weight" value={kg} min={35} max={180} step={0.5} unit="kg" onChange={setKg} />
          </>
        ) : (
          <>
            <Slider label="Height" value={Math.round(totalIn)} min={51} max={85} unit={`in · ${ft}′${inch}″`} onChange={(n) => setCm(n * 2.54)} />
            <Slider label="Weight" value={lb} min={77} max={400} unit="lb" onChange={(n) => setKg(n / 2.20462)} />
          </>
        )}
        {!compact && (
          <>
            <Slider label="Age" value={age} min={16} max={80} unit="yrs" onChange={setAge} />
            <div className="field">
              <label htmlFor="activity">Activity level</label>
              <select id="activity" value={act} onChange={(e) => setAct(parseFloat(e.target.value))}>
                {activity.map((a) => (
                  <option key={a.v} value={a.v}>
                    {a.label}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}
      </div>

      <div className="bmi-out" aria-live="polite">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <span className="eyebrow">Your BMI</span>
          <div className="seg" role="group" aria-label="Cut-off standard">
            <button className={std === "asian" ? "on" : ""} onClick={() => setStd("asian")}>
              Asian-Indian
            </button>
            <button className={std === "who" ? "on" : ""} onClick={() => setStd("who")}>
              WHO global
            </button>
          </div>
        </div>
        <div className="bmi-big">
          <strong>{r.bmi.toFixed(1)}</strong>
          <motion.span
            key={r.band.label}
            className="bmi-cat"
            style={{ color: r.band.color }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {r.band.label}
          </motion.span>
        </div>

        <div className="gauge">
          <motion.div className="gauge-marker" animate={{ left: `${pct(r.bmi)}%` }} transition={{ type: "spring", stiffness: 120, damping: 18 }}>
            {r.bmi.toFixed(1)}
          </motion.div>
          <div className="gauge-bar">
            {bands[std].map((b, i) => {
              const from = i === 0 ? G_MIN : bands[std][i - 1].max;
              const to = Math.min(b.max, G_MAX);
              return <span key={b.label} style={{ width: `${((to - from) / (G_MAX - G_MIN)) * 100}%`, background: b.color, opacity: b === r.band ? 1 : 0.35 }} />;
            })}
          </div>
          <div className="gauge-scale">
            {[G_MIN, ...bands[std].slice(0, -1).map((b) => b.max), G_MAX].map((t) => (
              <span key={t} style={{ left: `${pct(t)}%` }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="bmi-cards">
          <div>
            <span className="mono">Healthy weight for you</span>
            <strong>
              {w(r.lo).split(" ")[0]}–{w(r.hi)}
            </strong>
            <small>BMI 18.5–{std === "asian" ? "22.9" : "24.9"}</small>
          </div>
          {!compact ? (
            <>
              <div>
                <span className="mono">BMR · at rest</span>
                <strong>{Math.round(r.bmr)} kcal</strong>
                <small>Mifflin–St Jeor</small>
              </div>
              <div>
                <span className="mono">Maintenance</span>
                <strong>{Math.round(r.tdee)} kcal</strong>
                <small>BMR × activity</small>
              </div>
              <div>
                <span className="mono">Fat-loss target</span>
                <strong>{Math.round(r.target)} kcal</strong>
                <small>≈ 400 kcal deficit · {Math.round(r.protein)} g protein</small>
              </div>
            </>
          ) : (
            <div>
              <span className="mono">Standard</span>
              <strong>{std === "asian" ? "Asian-Indian" : "WHO"}</strong>
              <small>{std === "asian" ? "Lower cut-offs for South Asians" : "Global adult cut-offs"}</small>
            </div>
          )}
        </div>
        <p className="note">
          BMI is a screening tool, not a diagnosis — it doesn't separate muscle from fat. Pair it with waist
          circumference (Asian-Indian risk: ≥ 90 cm men, ≥ 80 cm women) and talk to a doctor about any health concerns.
        </p>
      </div>
    </div>
  );
}

export function BMIReferences() {
  return (
    <div className="feature-split">
      <div style={{ display: "grid", gap: 20 }}>
        <h3 className="h-sm">BMI cut-offs</h3>
        <table className="ref-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>WHO global</th>
              <th>Asian-Indian</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Underweight</td>
              <td>&lt; 18.5</td>
              <td>&lt; 18.5</td>
            </tr>
            <tr>
              <td>Healthy</td>
              <td>18.5 – 24.9</td>
              <td>18.5 – 22.9</td>
            </tr>
            <tr>
              <td>Overweight</td>
              <td>25.0 – 29.9</td>
              <td>23.0 – 24.9</td>
            </tr>
            <tr>
              <td>Obese</td>
              <td>≥ 30.0</td>
              <td>≥ 25.0</td>
            </tr>
          </tbody>
        </table>
        <p className="note">
          South Asians tend to carry more body fat and higher metabolic risk at the same BMI, which is why Indian consensus
          guidelines use lower thresholds [2][3].
        </p>
      </div>
      <div style={{ display: "grid", gap: 20 }}>
        <h3 className="h-sm">References</h3>
        <ol className="refs">
          {bmiReferences.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noreferrer">
                {r.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
