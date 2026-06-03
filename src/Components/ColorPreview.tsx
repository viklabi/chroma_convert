import ColorUtils from "../Utils/ColorUtils";
interface ColorPreviewProps {
  rgb: { r: number; g: number; b: number };
  hex: string;
  onRandom: () => void;
  onPickerChange: (hex: string) => void;
}
export default function ColorPreview({ rgb, hex, onRandom, onPickerChange, }: ColorPreviewProps) {
  const lum = ColorUtils.getLuminance(rgb.r, rgb.g, rgb.b);
  const whiteContrast = ColorUtils.getContrastRatio(lum, 1).toFixed(2);
  const blackContrast = ColorUtils.getContrastRatio(lum, 0).toFixed(2);
  return (
    <div className="card">
      <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#555] mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c8ff20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" />
          </svg>
          Live Preview
        </span>
      </div>

      {/* Swatch */}
      <div style={{
        width: "100%", aspectRatio: "1", borderRadius: 12, overflow: "hidden",
        position: "relative", marginBottom: 20,
        backgroundImage: "linear-gradient(45deg,#2a2a2a 25%,transparent 25%),linear-gradient(-45deg,#2a2a2a 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#2a2a2a 75%),linear-gradient(-45deg,transparent 75%,#2a2a2a 75%)",
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
      }}>
        {/* <div style={{ position: "absolute", inset: 0, backgroundColor: hex, transition: "background-color 0.2s ease" }} />
      </div> */}
        <div className="absolute inset-0 transition-colors duration-200" style={{ backgroundColor: hex }} />
      </div>

      {/* Contrast rows */}
      {[
        { label: "on White", textColor: "#fff", ratio: whiteContrast },
        { label: "on Black", textColor: "#000", ratio: blackContrast },
      ].map(({ label, textColor, ratio }) => (

        <div className="flex items-center justify-between py-2.5 px-3.5 bg-[#1a1a1c] rounded-[10px] mb-2" key={label} style={{  background: "#1a1a1c", borderRadius: 10, marginBottom: 8,
        }}>
          <span className="text-[#555] text-xs">{label}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, backgroundColor: hex, color: textColor,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, border: "1px solid rgba(255,255,255,0.06)",
            }}>Aa</div>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#888" }}>{ratio}:1</span>
          </div>
        </div>
      ))}

      {/* Buttons */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 20 }}>

        <button className='btn text-black flex items-center justify-center gap-1.5 px-4 rounded-[10px] text-[13px] border-0' onClick={onRandom} style={{backgroundColor: hex}}>

          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" />
            <polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" />
          </svg>
          Random
        </button>
        <label className="btn bg-[#222] text-[#e8e8e8] border border-solid border-[#333] cursor-pointer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          Pick
          <input type="color" value={hex} onChange={(e) => onPickerChange(e.target.value)} className="hidden" />
        </label>
      </div>
    </div>
  );
}