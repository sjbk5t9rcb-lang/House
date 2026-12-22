import type { HouseParams } from '../types';

interface ControlsPanelProps {
  params: HouseParams;
  onPatch: (patch: Partial<HouseParams>) => void;
  onFloorsChange: (floors: number) => void;
}

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
}

function NumberField({ label, value, onChange, min, max, step, unit }: NumberFieldProps) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="field-input">
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <span className="unit">{unit}</span>
      </span>
    </label>
  );
}

export function ControlsPanel({ params, onPatch, onFloorsChange }: ControlsPanelProps) {
  return (
    <section className="panel-section">
      <h2>Lot &amp; house</h2>
      <NumberField
        label="Lot width"
        value={params.lotWidth}
        min={5}
        max={60}
        step={0.5}
        unit="m"
        onChange={(v) => onPatch({ lotWidth: v })}
      />
      <NumberField
        label="Lot depth"
        value={params.lotDepth}
        min={5}
        max={60}
        step={0.5}
        unit="m"
        onChange={(v) => onPatch({ lotDepth: v })}
      />
      <NumberField
        label="House width"
        value={params.houseWidth}
        min={2}
        max={40}
        step={0.5}
        unit="m"
        onChange={(v) => onPatch({ houseWidth: v })}
      />
      <NumberField
        label="House depth"
        value={params.houseDepth}
        min={2}
        max={40}
        step={0.5}
        unit="m"
        onChange={(v) => onPatch({ houseDepth: v })}
      />
      <NumberField
        label="Floors"
        value={params.floors}
        min={1}
        max={4}
        step={1}
        unit=""
        onChange={onFloorsChange}
      />
      <NumberField
        label="Floor height"
        value={params.floorHeight}
        min={2}
        max={4}
        step={0.1}
        unit="m"
        onChange={(v) => onPatch({ floorHeight: v })}
      />
      <NumberField
        label="Front setback"
        value={params.frontSetback}
        min={0}
        max={20}
        step={0.5}
        unit="m"
        onChange={(v) => onPatch({ frontSetback: v })}
      />
      <p className="hint">The house is centered on the lot left/right; rear setback is derived.</p>
    </section>
  );
}
