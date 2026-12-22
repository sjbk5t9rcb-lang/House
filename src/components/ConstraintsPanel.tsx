import type { ConstraintResult, DesignBrief } from '../constraints';
import { ROOM_TYPE_LABELS } from '../layout';
import type { RoomType } from '../types';

interface ConstraintsPanelProps {
  results: ConstraintResult[];
  brief: DesignBrief;
}

export function ConstraintsPanel({ results, brief }: ConstraintsPanelProps) {
  const failures = results.filter((r) => !r.pass);
  return (
    <section className="panel-section">
      <h2>Design brief checks</h2>
      <p className={failures.length === 0 ? 'summary pass' : 'summary fail'}>
        {failures.length === 0
          ? 'All constraints satisfied.'
          : `${failures.length} constraint${failures.length === 1 ? '' : 's'} violated.`}
      </p>
      <ul className="constraint-list">
        {results.map((r) => (
          <li key={r.id} className={r.pass ? 'constraint pass' : 'constraint fail'}>
            <span className="constraint-icon">{r.pass ? '✓' : '✗'}</span>
            <span className="constraint-body">
              <span className="constraint-label">{r.label}</span>
              <span className="constraint-detail">
                needs {r.required} · actual {r.actual}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <details className="brief-reference">
        <summary>Design brief defaults</summary>
        <ul>
          <li>Lot coverage ≤ {brief.maxLotCoverage * 100}%</li>
          <li>Floors ≤ {brief.maxFloors}, height ≤ {brief.maxBuildingHeight} m</li>
          <li>Floor height {brief.minFloorHeight}–{brief.maxFloorHeight} m</li>
          <li>
            Setbacks: front ≥ {brief.minSetbackFront} m, rear ≥ {brief.minSetbackBack} m, sides ≥{' '}
            {brief.minSetbackSide} m
          </li>
          <li>Minimum room dimensions ≥ {brief.minRoomDimension} m</li>
          <li>
            Minimum room areas:{' '}
            {(Object.keys(brief.minRoomArea) as RoomType[])
              .map((t) => `${ROOM_TYPE_LABELS[t]} ≥ ${brief.minRoomArea[t]} m²`)
              .join(', ')}
          </li>
        </ul>
      </details>
    </section>
  );
}
