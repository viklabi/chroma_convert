import { useState, useCallback, useRef, useEffect } from "react";

import ColorUtils from "./Utils/ColorUtils";
import ColorPreview from "./Components/ColorPreview";
import ColorHarmonies from "./Components/ColorHarmonies";
import HexInput from "./Components/HexInput";
import RgbInput from "./Components/RgbInput";
import HslInput from "./Components/HslInput";
import CmykInput from "./Components/CmykInput";
import OklchInput from "./Components/OklchInput";
import ColorNameInput from "./Components/ColorNameInput";
import ColorHistory from "./Components/ColorHistory";
import Toast from "./Components/Toast";

export default function App() {
  interface RgbState { r: number; g: number; b: number; }
  const [rgb, setRgb] = useState<RgbState>({ r: 99, g: 102, b: 241 });
  const [history, setHistory] = useState<string[]>([]);
  const [toast, setToast] = useState<{ visible: boolean; message: string }>({ visible: false, message: "" });
  //const [randomBg, setRandomBg] = useState('#c8ff20');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Derived values — computed fresh each render, no sync needed
  const hex = ColorUtils.rgbToHex(rgb.r, rgb.g, rgb.b);
  const hsl = ColorUtils.rgbToHsl(rgb.r, rgb.g, rgb.b);
  const cmyk = ColorUtils.rgbToCmyk(rgb.r, rgb.g, rgb.b);
  const oklch = ColorUtils.rgbToOklch(rgb.r, rgb.g, rgb.b);
  const name = ColorUtils.getColorName(hex);

  // Single setter — clamps values and updates history
  interface SetColorFunc { (r: number, g: number, b: number): void; }

  const setColor: SetColorFunc = useCallback((r, g, b) => {
    r = Math.max(0, Math.min(255, Math.round(r)));
    g = Math.max(0, Math.min(255, Math.round(g)));
    b = Math.max(0, Math.min(255, Math.round(b)));

    const newHex = ColorUtils.rgbToHex(r, g, b);
    setRgb({ r, g, b });
    setHistory((prev : string[]) => {
      if (prev[0] === newHex) return prev;
      return [newHex, ...prev.filter((h) => h !== newHex)].slice(0, 10);
    });
  }, []);

  interface SetColorFromHexFunc { (h: string): void; }
  const setColorFromHex: SetColorFromHexFunc = useCallback((h) => {
    const parsed = ColorUtils.hexToRgb(h);
    if (parsed) setColor(parsed.r, parsed.g, parsed.b);
  }, [setColor]);

  // Toast
  interface ShowToastFunc { (msg: string): void; }
  const showToast: ShowToastFunc = (msg) => {
    setToast({ visible: true, message: msg });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2200);
  };
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => showToast(`Copied: ${text}`));

  // Input handlers
  const handleHex = (val: string) => setColorFromHex(val.startsWith("#") ? val : "#" + val);

  const handleRgb = (channel: "r" | "g" | "b", val: number) =>
    setColor(channel === "r" ? val : rgb.r, channel === "g" ? val : rgb.g, channel === "b" ? val : rgb.b);

  interface HandleHslFunc { (channel: string, val: number): void; }
  const handleHsl: HandleHslFunc = (channel, val) => {
    const next = { ...hsl, [channel]: val };
    const r2 = ColorUtils.hslToRgb(next.h, next.s, next.l);
    setColor(r2.r, r2.g, r2.b);
  };

  interface HandleCmykFunc { (channel: string, val: number): void; }
  const handleCmyk: HandleCmykFunc = (channel, val) => {
    const next = { ...cmyk, [channel]: val };
    const r2 = ColorUtils.cmykToRgb(next.c, next.m, next.y, next.k);
    setColor(r2.r, r2.g, r2.b);
  };

  interface HandleOklchFunc { (channel: string, val: number): void; }
  const handleOklch: HandleOklchFunc = (channel, val) => {
    const next = { ...oklch, [channel]: val };
    const r2 = ColorUtils.oklchToRgb(next.l, next.c, next.h);
    setColor(r2.r, r2.g, r2.b);
  };

  const handleRandom = () =>
    setColor(Math.floor(Math.random() * 256), Math.floor(Math.random() * 256), Math.floor(Math.random() * 256));

  useEffect(() => { setHistory([hex]); }, []);


  return (
    <>
      <div className="relative overflow-x-hidden min-h-screen bg-[#0d0d0f] app-noise">
        <div className="app-inner relative z-1 max-w-300 mx-auto px-6 pt-10 pb-20">
          <header className="text-center mb-14">
            <h1 className="text-[clamp(2.8rem,6vw,5rem)] font-extrabold tracking-[-0.03em] leading-none text-white">Chroma<span className="bg-linear-to-br from-[#c8ff20] to-[#20ffd4] bg-clip-text text-transparent">Convert</span></h1>
            <p className="mt-4 text-[#555] text-base font-normal tracking-[0.01em]">Universal color code converter — HEX · RGB · HSL · CMYK · OKLCH</p>
          </header>
          {/* grid-cols-[340px_1fr] md:grid-cols-1 */}
          <div className="flex flex-col justify-center items-center gap-6 lg:flex-row lg:justify-around lg:items-start">

            {/* Left column */}
            <div className="w-9/12 lg:w-fit">
              <ColorPreview
                rgb={rgb}
                hex={hex}
                onRandom={handleRandom}
                onPickerChange={setColorFromHex}
              />
              <ColorHarmonies hsl={hsl} onSelectColor={setColorFromHex} />
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-6 w-full">
              <HexInput value={hex} onChange={handleHex} onCopy={() => copy(hex)} />

              <RgbInput r={rgb.r} g={rgb.g} b={rgb.b} onChange={handleRgb} onCopy={() => copy(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)} />

              <HslInput h={hsl.h} s={hsl.s} l={hsl.l} onChange={handleHsl} onCopy={() => copy(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`)} />

              <CmykInput c={cmyk.c} m={cmyk.m} y={cmyk.y} k={cmyk.k} onChange={handleCmyk} onCopy={() => copy(`cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`)} />

              <OklchInput l={oklch.l} c={oklch.c} h={oklch.h} onChange={handleOklch} onCopy={() => copy(`oklch(${oklch.l} ${oklch.c} ${oklch.h})`)} />

              <ColorNameInput name={name} />
            </div>
          </div>

          <ColorHistory history={history} onSelect={setColorFromHex} />
        </div>
      </div>

      <Toast visible={toast.visible} message={toast.message} />
    </>
  );
}