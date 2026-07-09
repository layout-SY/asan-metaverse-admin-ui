import type { ControlSpec } from "../model/types";

type ControlFieldProps = {
  spec: ControlSpec;
  value: number;
  onChange: (next: number) => void;
};

const ControlField = ({ spec, value, onChange }: ControlFieldProps) => {
  if (spec.kind === "preset-chips") {
    const presets = spec.presets ?? [];
    return (
      <div className="calendar-control-field">
        <span className="calendar-control-label">{spec.label}</span>
        <div className="calendar-control-chips">
          {presets.map((preset) => (
            <button key={preset} type="button" className={`calendar-control-chip${value === preset ? " active" : ""}`} onClick={() => onChange(preset)}>
              {preset}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (spec.kind === "number") {
    return (
      <div className="calendar-control-field">
        <span className="calendar-control-label">{spec.label}</span>
        <input
          type="number"
          className="calendar-control-number"
          value={value}
          min={spec.min}
          max={spec.max}
          onChange={(e) => {
            const n = Number(e.currentTarget.value);
            if (!Number.isNaN(n)) onChange(n);
          }}
        />
      </div>
    );
  }

  return null;
};

export default ControlField;
