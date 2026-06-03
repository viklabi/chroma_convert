import CopyButton from "./CopyButton";

const CHANNELS: { id: "r" | "g" | "b"; label: string; tagClass: string }[] = [
  { id: "r", label: "R", tagClass: "r" },
  { id: "g", label: "G", tagClass: "g" },
  { id: "b", label: "B", tagClass: "b" },
];
interface RgbInputProps {
  r: number;
  g: number;
  b: number;
  onChange: (channel: "r" | "g" | "b", val: number) => void;
  onCopy: () => void;
}

export default function RgbInput({ r, g, b, onChange, onCopy }:RgbInputProps) {
  const vals = { r, g, b };

  return (
    <div className="card">
      <div className="card-label">
        <span className="card-label-left">
          <span className="dot" style={{ background: "#ff6b6b" }} />
          RGB
        </span>
        <CopyButton onCopy={onCopy} />
      </div>
      <div className="input-row input-row-3">
        {CHANNELS.map(({ id, label, tagClass }) => (
          <div className="field-wrap" key={id}>
            <input
              className="field-input"
              type="number"
              min={0}
              max={255}
              value={vals[id]}
              onChange={(e) => onChange(id, Number(e.target.value))}
            />
            <span className={`field-tag ${tagClass}`}>{label}</span>
          </div>
        ))}
      </div>
      <div className="css-string">{`rgb(${r}, ${g}, ${b})`}</div>
    </div>
  );
}