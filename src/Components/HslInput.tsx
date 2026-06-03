import CopyButton from "./CopyButton";

const CHANNELS = [
  { id: "h", label: "H°", max: 360 },
  { id: "s", label: "S%", max: 100 },
  { id: "l", label: "L%", max: 100 },
];
interface HslInputProps {
  h: number;
  s: number;
  l: number;
  onChange: (channel: string, value: number) => void;
  onCopy: () => void;
}

export default function HslInput({ h, s, l, onChange, onCopy }: HslInputProps) {
  const vals = { h, s, l };

  return (
    <div className="card">
      <div className="card-label">
        <span className="card-label-left">
          <span className="dot" style={{ background: "#d46bff" }} />
          HSL
        </span>
        <CopyButton onCopy={onCopy} />
      </div>
      <div className="input-row input-row-3">
        {CHANNELS.map(({ id, label, max }) => (
          <div className="field-wrap" key={id}>
            <input
              className="field-input"
              type="number"
              min={0}
              max={max}
              value={vals[id as keyof typeof vals]}
              onChange={(e) => onChange(id, Number(e.target.value))}
            />
            <span className="field-tag">{label}</span>
          </div>
        ))}
      </div>
      <div className="css-string">{`hsl(${h}, ${s}%, ${l}%)`}</div>
    </div>
  );
}