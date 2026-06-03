import { useState, useEffect } from "react";
import CopyButton from "./CopyButton";

interface HexInputProps {
  value: string;
  onChange: (value: string) => void;
  onCopy: () => void;
}

export default function HexInput({ value, onChange, onCopy }: HexInputProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
    onChange(e.target.value);
  };

  const handleBlur = () => {
    setLocalValue(value);
  };

  return (
    <div className="card">
      <div className="card-label">
        <span className="card-label-left">
          <span className="dot" style={{ background: "#6bb8ff" }} />
          HEX
        </span>
        <CopyButton onCopy={onCopy} />
      </div>
      <div className="field-wrap">
        <input
          className="field-input large"
          type="text"
          value={localValue}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="#000000"
          maxLength={7}
          spellCheck={false}
        />
      </div>
    </div>
  );
}