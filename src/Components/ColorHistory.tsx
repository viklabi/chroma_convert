import { useState } from "react";

function HistorySwatch({ hex, onSelect }: { hex: string; onSelect: (hex: string) => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <div
        onClick={() => onSelect(hex)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: 52, height: 52, borderRadius: 10, backgroundColor: hex, cursor: "pointer",
          border: "1px solid rgba(255,255,255,0.06)",
          transform: hovered ? "scale(1.12)" : "scale(1)",
          boxShadow: hovered ? "0 6px 20px rgba(0,0,0,0.5)" : "none",
          transition: "transform 0.15s, box-shadow 0.15s",
        }}
      />
      <div style={{
        position: "absolute", bottom: -28, left: "50%", transform: "translateX(-50%)",
        background: "#222", color: "#aaa", fontFamily: "'DM Mono', monospace",
        fontSize: 10, padding: "3px 6px", borderRadius: 4, whiteSpace: "nowrap",
        pointerEvents: "none", opacity: hovered ? 1 : 0, transition: "opacity 0.15s",
      }}>
        {hex}
      </div>
    </div>
  );
}

export default function ColorHistory({ history, onSelect }: { history: string[]; onSelect: (hex: string) => void }) {
  if (!history.length) return null;

  return (
    <div style={{ marginTop: 48 }}>
      <div style={{
        fontSize: 10, fontWeight: 700, letterSpacing: "0.15em",
        textTransform: "uppercase", color: "#555", marginBottom: 16,
      }}>
        Recent Colors
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {history.map((hex) => (
          <HistorySwatch key={hex} hex={hex} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}