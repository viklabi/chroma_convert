import CopyButton from "./CopyButton";

const CHANNELS = [
  { id: "l", label: "L",  step: 0.01,  max: 1 },
  { id: "c", label: "C",  step: 0.001, max: 0.4 },
  { id: "h", label: "H°", step: 1,     max: 360 },
];
interface OklchInputProps {
  l: number;
  c: number;
  h: number;
  onChange: (channel: string, value: number) => void;
  onCopy: () => void;
}

export default function OklchInput({ l, c, h, onChange, onCopy }: OklchInputProps) {
  const vals = { l, c, h };

  return (
    <div className="card" style={{ borderColor: "rgba(200,255,32,0.12)" }}>
      <div className="card-label">
        <span className="card-label-left">
          <span className="dot" style={{ background: "#c8ff20" }} />
          OKLCH
          <span className="badge-new">Modern CSS</span>
        </span>
        <CopyButton onCopy={onCopy} />
      </div>
      <div className="input-row input-row-3">
        {CHANNELS.map(({ id, label, step, max }) => (
          <div className="field-wrap" key={id}>
            <input
              className="field-input"
              type="number"
              min={0}
              max={max}
              step={step}
              value={vals[id as keyof typeof vals]}
              onChange={(e) => onChange(id, parseFloat(e.target.value))}
            />
            <span className="field-tag">{label}</span>
          </div>
        ))}
      </div>
      <div className="css-string">{`oklch(${l} ${c} ${h})`}</div>
    </div>
  );
}