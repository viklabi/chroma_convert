import ColorUtils from "../Utils/ColorUtils";

function HarmonyRow({ label, hexes, onSelect }: { label: string; hexes: string[]; onSelect: (hex: string) => void }) {
  return (
    <div style={{ marginBottom: 16,}}>
      <div style={{ fontSize: 10, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {hexes.map((hex : string) => (
          <div
            key={hex}
            onClick={() => onSelect(hex)}
            title={hex}
            style={{
              width: 40, height: 40, borderRadius: 8, backgroundColor: hex,
              cursor: "pointer", border: "1px solid rgba(255,255,255,0.06)",
              transition: "transform 0.15s, box-shadow 0.15s", flexShrink: 0,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.4)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ColorHarmonies({ hsl, onSelectColor }: { hsl: { h: number; s: number; l: number }; onSelectColor: (hex: string) => void }) {
  const { h, s, l } = hsl;

  const makeHex = (hue: number) => {
    const rgb = ColorUtils.hslToRgb(hue, s, l);
    return ColorUtils.rgbToHex(rgb.r, rgb.g, rgb.b);
  };

  return (
    <div className="card mt-4">
      <div className="card-label">
        <span>Color Harmonies</span>
        </div>
      <HarmonyRow label="Complementary" hexes={[makeHex((h + 180) % 360)]} onSelect={onSelectColor} />
      <HarmonyRow label="Triadic" hexes={[makeHex((h + 120) % 360), makeHex((h + 240) % 360)]} onSelect={onSelectColor} />
      <HarmonyRow label="Analogous" hexes={[makeHex((h + 30) % 360), makeHex((h - 30 + 360) % 360)]} onSelect={onSelectColor} />
    </div>
  );
}