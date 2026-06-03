export default function ColorNameInput({ name }: { name: string | null }) {
  return (
    <div className="card">
      <div className="card-label">
        <span className="card-label-left">
          <span className="dot" style={{ background: "#ff9f6b" }} />
          CSS Color Name
        </span>
      </div>
      <input
        className="color-name-input"
        type="text"
        value={name || "No exact match"}
        readOnly
      />
      <div className="field-hint">Nearest named CSS color</div>
    </div>
  );
}