import CopyButton from "./CopyButton";

type CmykChannel = "c" | "m" | "y" | "k";
const CHANNELS: { id: CmykChannel; label: string; tagClass: string }[] = [
  { id: "c", label: "C", tagClass: "c" },
  { id: "m", label: "M", tagClass: "m" },
  { id: "y", label: "Y", tagClass: "y" },
  { id: "k", label: "K", tagClass: "" },
];
interface CmykInputProps {
  c: number;
  m: number;
  y: number;
  k: number;
  onChange: (channel: CmykChannel, value: number) => void;
  onCopy: () => void;
}

export default function CmykInput({ c, m, y, k, onChange, onCopy }: CmykInputProps) {
  const vals: Record<CmykChannel, number> = { c, m, y, k };

  return (
    <div className="card">
      <div className="card-label">
        <span className="card-label-left">
          <span className="dot" style={{ background: "#20d4ff" }} />
          CMYK
        </span>
        <CopyButton onCopy={onCopy} />
      </div>
      <div className="input-row input-row-4">
        {CHANNELS.map(({ id, label, tagClass }) => (
          <div className="field-wrap" key={id}>
            <input
              className="field-input"
              style={{ fontSize: 16, paddingRight: 28 }}
              type="number"
              min={0}
              max={100}
              value={vals[id]}
              onChange={(e) => onChange(id, Number(e.target.value))}
            />
            <span className={`field-tag ${tagClass}`}>{label}</span>
          </div>
        ))}
      </div>
      <div className="css-string">{`cmyk(${c}%, ${m}%, ${y}%, ${k}%)`}</div>
    </div>
  );
}