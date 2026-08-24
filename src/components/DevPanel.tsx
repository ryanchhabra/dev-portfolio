import { useState } from "react";
import "./DevPanel.css";

export interface RaysConfig {
  color: string;
  speed: number;
  lightSpread: number;
  rayLength: number;
  fadeDistance: number;
  saturation: number;
  noiseAmount: number;
  distortion: number;
}

export interface DelayConfig {
  wordmark: number;
  name: number;
  role: number;
  location: number;
  education: number;
  scrollCue: number;
}

interface DevPanelProps {
  rays: RaysConfig;
  onRaysChange: (next: RaysConfig) => void;
  delays: DelayConfig;
  onDelaysChange: (next: DelayConfig) => void;
  floatDuration: number;
  onFloatDurationChange: (next: number) => void;
}

/** Sets a CSS custom property on the document root. */
function setVar(name: string, value: string) {
  document.documentElement.style.setProperty(name, value);
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="dp-field">
      <span>{label}</span>
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function RangeField({
  label,
  value,
  min,
  max,
  step,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="dp-field">
      <span>
        {label} <b>{value}{unit}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  );
}

/**
 * Temporary control panel exposing every tunable visual/motion value on the
 * page — everything wired to a CSS custom property applies instantly and
 * globally; the rays/delay/duration props round-trip through App because
 * they're real React props (WebGL uniforms, FloatIn timings), not CSS.
 *
 * To remove: delete this file, DevPanel.css, and the <DevPanel /> usage +
 * lifted state in App.tsx.
 */
export default function DevPanel({
  rays,
  onRaysChange,
  delays,
  onDelaysChange,
  floatDuration,
  onFloatDurationChange,
}: DevPanelProps) {
  const [open, setOpen] = useState(false);

  const [bgAngle, setBgAngle] = useState(160);
  const [bgStart, setBgStart] = useState("#17181a");
  const [bgEnd, setBgEnd] = useState("#121315");

  const [accentAngle, setAccentAngle] = useState(135);
  const [accentStart, setAccentStart] = useState("#3ddc97");
  const [accentEnd, setAccentEnd] = useState("#1fa97b");

  const [raysOpacity, setRaysOpacity] = useState(0.55);


  const [colorHeading, setColorHeading] = useState("#f5f4f1");
  const [colorRole, setColorRole] = useState("#e2e0db");
  const [colorMeta, setColorMeta] = useState("#b7b5b0");
  const [colorWordmark, setColorWordmark] = useState("#d8d6d1");
  const [colorDim, setColorDim] = useState("#8a8884");

  const [nameSize, setNameSize] = useState(6.2);
  const [roleSize, setRoleSize] = useState(1.7);
  const [wordmarkSize, setWordmarkSize] = useState(1.5);

  const [floatDistance, setFloatDistance] = useState(12);
  const [bounceDistance, setBounceDistance] = useState(5);
  const [bounceDuration, setBounceDuration] = useState(1.6);

  const [revealDuration, setRevealDuration] = useState(600);
  const [revealRise, setRevealRise] = useState(24);

  return (
    <>
      <button className="dp-toggle" onClick={() => setOpen((o) => !o)}>
        {open ? "Close" : "Adjust"}
      </button>

      <aside className={`dp-panel${open ? " dp-open" : ""}`}>
        <div className="dp-section">
          <h3>Background</h3>
          <RangeField label="Angle" value={bgAngle} min={0} max={360} step={1} unit="°" onChange={(v) => { setBgAngle(v); setVar("--bg-angle", `${v}deg`); }} />
          <ColorField label="Start" value={bgStart} onChange={(v) => { setBgStart(v); setVar("--bg-start", v); }} />
          <ColorField label="End" value={bgEnd} onChange={(v) => { setBgEnd(v); setVar("--bg-end", v); }} />
        </div>

        <div className="dp-section">
          <h3>Accent gradient</h3>
          <RangeField label="Angle" value={accentAngle} min={0} max={360} step={1} unit="°" onChange={(v) => { setAccentAngle(v); setVar("--accent-angle", `${v}deg`); }} />
          <ColorField label="Start" value={accentStart} onChange={(v) => { setAccentStart(v); setVar("--accent-start", v); }} />
          <ColorField label="End" value={accentEnd} onChange={(v) => { setAccentEnd(v); setVar("--accent-end", v); }} />
        </div>

        <div className="dp-section">
          <h3>Rays (WebGL)</h3>
          <ColorField label="Color" value={rays.color} onChange={(v) => onRaysChange({ ...rays, color: v })} />
          <RangeField label="Opacity" value={raysOpacity} min={0} max={1} step={0.01} onChange={(v) => { setRaysOpacity(v); setVar("--rays-opacity", `${v}`); }} />
          <RangeField label="Speed" value={rays.speed} min={0} max={3} step={0.05} onChange={(v) => onRaysChange({ ...rays, speed: v })} />
          <RangeField label="Light spread" value={rays.lightSpread} min={0.1} max={3} step={0.05} onChange={(v) => onRaysChange({ ...rays, lightSpread: v })} />
          <RangeField label="Ray length" value={rays.rayLength} min={0.5} max={6} step={0.1} onChange={(v) => onRaysChange({ ...rays, rayLength: v })} />
          <RangeField label="Fade distance" value={rays.fadeDistance} min={0.2} max={4} step={0.1} onChange={(v) => onRaysChange({ ...rays, fadeDistance: v })} />
          <RangeField label="Saturation" value={rays.saturation} min={0} max={1} step={0.05} onChange={(v) => onRaysChange({ ...rays, saturation: v })} />
          <RangeField label="Noise" value={rays.noiseAmount} min={0} max={1} step={0.02} onChange={(v) => onRaysChange({ ...rays, noiseAmount: v })} />
          <RangeField label="Distortion" value={rays.distortion} min={0} max={2} step={0.05} onChange={(v) => onRaysChange({ ...rays, distortion: v })} />
        </div>

        <div className="dp-section">
          <h3>Scroll reveal</h3>
          <RangeField label="Duration" value={revealDuration} min={150} max={1500} step={10} unit="ms" onChange={(v) => { setRevealDuration(v); setVar("--reveal-duration", `${v}ms`); }} />
          <RangeField label="Rise" value={revealRise} min={0} max={80} step={2} unit="px" onChange={(v) => { setRevealRise(v); setVar("--reveal-rise", `${v}px`); }} />
        </div>

        <div className="dp-section">
          <h3>Text colors</h3>
          <ColorField label="Heading" value={colorHeading} onChange={(v) => { setColorHeading(v); setVar("--color-heading", v); }} />
          <ColorField label="Role" value={colorRole} onChange={(v) => { setColorRole(v); setVar("--color-role", v); }} />
          <ColorField label="Meta" value={colorMeta} onChange={(v) => { setColorMeta(v); setVar("--color-meta", v); }} />
          <ColorField label="Wordmark" value={colorWordmark} onChange={(v) => { setColorWordmark(v); setVar("--color-wordmark", v); }} />
          <ColorField label="Dim (scroll cue)" value={colorDim} onChange={(v) => { setColorDim(v); setVar("--color-dim", v); }} />
        </div>

        <div className="dp-section">
          <h3>Type scale (max size)</h3>
          <RangeField label="Name" value={nameSize} min={2} max={10} step={0.1} unit="rem" onChange={(v) => { setNameSize(v); setVar("--name-size-max", `${v}rem`); }} />
          <RangeField label="Role" value={roleSize} min={0.9} max={3} step={0.05} unit="rem" onChange={(v) => { setRoleSize(v); setVar("--role-size-max", `${v}rem`); }} />
          <RangeField label="Wordmark" value={wordmarkSize} min={0.8} max={2.5} step={0.05} unit="rem" onChange={(v) => { setWordmarkSize(v); setVar("--wordmark-size-max", `${v}rem`); }} />
        </div>

        <div className="dp-section">
          <h3>Entrance stagger (ms)</h3>
          <RangeField label="Wordmark" value={delays.wordmark} min={0} max={2000} step={10} onChange={(v) => onDelaysChange({ ...delays, wordmark: v })} />
          <RangeField label="Name" value={delays.name} min={0} max={2000} step={10} onChange={(v) => onDelaysChange({ ...delays, name: v })} />
          <RangeField label="Role" value={delays.role} min={0} max={2000} step={10} onChange={(v) => onDelaysChange({ ...delays, role: v })} />
          <RangeField label="Location" value={delays.location} min={0} max={2000} step={10} onChange={(v) => onDelaysChange({ ...delays, location: v })} />
          <RangeField label="Education" value={delays.education} min={0} max={2000} step={10} onChange={(v) => onDelaysChange({ ...delays, education: v })} />
          <RangeField label="Scroll cue" value={delays.scrollCue} min={0} max={2000} step={10} onChange={(v) => onDelaysChange({ ...delays, scrollCue: v })} />
          <RangeField label="Duration (each)" value={floatDuration} min={100} max={1500} step={10} onChange={onFloatDurationChange} />
          <RangeField label="Rise distance" value={floatDistance} min={0} max={60} step={1} unit="px" onChange={(v) => { setFloatDistance(v); setVar("--float-distance", `${v}px`); }} />
        </div>

        <div className="dp-section">
          <h3>Scroll cue bounce</h3>
          <RangeField label="Distance" value={bounceDistance} min={0} max={20} step={1} unit="px" onChange={(v) => { setBounceDistance(v); setVar("--bounce-distance", `${v}px`); }} />
          <RangeField label="Duration" value={bounceDuration} min={0.4} max={4} step={0.1} unit="s" onChange={(v) => { setBounceDuration(v); setVar("--bounce-duration", `${v}s`); }} />
        </div>
      </aside>
    </>
  );
}
