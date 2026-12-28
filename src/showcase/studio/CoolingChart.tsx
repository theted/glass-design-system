import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { GlassTable } from 'glass-design-system';
import { NOW, SLOW, clock, readings } from './data';
import type { Lehr, Reading } from './data';

const HEIGHT = 288;
const EDGE = { top: 16, right: 16, bottom: 28, left: 44 };
const TOP = 600;

/** The width of an element, as it changes. */
const useWidth = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const watch = new ResizeObserver(([entry]) => setWidth(Math.round(entry!.contentRect.width)));
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);
  return [ref, width] as const;
};

const path = (points: [number, number][]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('');

/** One lehr's day: the planned curve, and what the thermometer says so far. */
export const CoolingChart = ({ lehr }: { lehr: Lehr }) => {
  const [ref, width] = useWidth();
  const [at, setAt] = useState<number | null>(null);
  const data = readings(lehr);
  const [start, end] = [data[0]!.t, data[data.length - 1]!.t];
  const inner = Math.max(0, width - EDGE.left - EDGE.right);
  const x = (t: number) => EDGE.left + ((t - start) / (end - start)) * inner;
  const y = (c: number) => EDGE.top + (1 - c / TOP) * (HEIGHT - EDGE.top - EDGE.bottom);

  const past = data.filter((r): r is Reading & { measured: number } => r.measured !== null);
  const last = past[past.length - 1]!;
  const measured = path(past.map((r) => [x(r.t), y(r.measured)]));

  // Whole hours, as many as fit without crowding.
  const step = [60, 120, 180, 240].find((s) => (s / (end - start)) * inner >= 64) ?? 360;
  const hours = Array.from({ length: Math.ceil((end - start) / step) + 1 }, (_, i) => Math.ceil(start / step) * step + i * step).filter((t) => t <= end);

  const point = at === null ? null : data[Math.min(at, data.length - 1)]!;

  const follow = (e: PointerEvent<SVGSVGElement>) => {
    const t = start + ((e.clientX - e.currentTarget.getBoundingClientRect().left - EDGE.left) / inner) * (end - start);
    setAt(Math.min(data.length - 1, Math.max(0, Math.round((t - start) / 10))));
  };

  const walk = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1, PageUp: 6, PageDown: -6 }[e.key];
    if (e.altKey || e.ctrlKey || e.metaKey || !(by || e.key === 'Home' || e.key === 'End')) return;
    e.preventDefault();
    setAt((i) => (by ? Math.min(data.length - 1, Math.max(0, (i ?? past.length - 1) + by)) : e.key === 'Home' ? 0 : data.length - 1));
  };

  const say = (r: Reading) => `${clock(r.t)}, ${r.measured === null ? '' : `measured ${r.measured}°, `}plan ${r.plan}°`;

  return (
    <div ref={ref} className="cooling">
      <div className="cooling__legend">
        <span className="cooling__key cooling__key--measured">Measured</span>
        <span className="cooling__key cooling__key--plan">Plan</span>
        <span className="cooling__key cooling__key--slow">Go slowly here, or it cracks</span>
      </div>
      {width > 0 && (
        <svg
          width={width}
          height={HEIGHT}
          role="slider"
          tabIndex={0}
          aria-label={`${lehr.name}, temperature through the day`}
          aria-valuemin={0}
          aria-valuemax={data.length - 1}
          aria-valuenow={at ?? past.length - 1}
          aria-valuetext={say(point ?? last)}
          className="cooling__plot"
          onPointerMove={follow}
          onPointerDown={follow}
          onPointerLeave={() => setAt(null)}
          onKeyDown={walk}
          onBlur={() => setAt(null)}
        >
          <defs>
            <linearGradient id="cooling-glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--color-light)" stopOpacity="0.18" />
              <stop offset="1" stopColor="var(--color-light)" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect x={EDGE.left} width={inner} y={y(SLOW.from)} height={y(SLOW.to) - y(SLOW.from)} className="cooling__slow" />
          {[0, 200, 400, 600].map((c) => (
            <g key={c}>
              <line x1={EDGE.left} x2={EDGE.left + inner} y1={y(c)} y2={y(c)} className="cooling__line" />
              <text x={EDGE.left - 10} y={y(c)} dy="0.32em" textAnchor="end">{c}°</text>
            </g>
          ))}
          {hours.map((t) => (
            <text key={t} x={x(t)} y={HEIGHT - 6} textAnchor="middle">{clock(t)}</text>
          ))}

          <path d={path(lehr.plan.map(([t, c]) => [x(t), y(c)]))} className="cooling__plan" />
          <path d={`${measured}L${x(last.t)},${y(0)}L${x(start)},${y(0)}Z`} fill="url(#cooling-glow)" />
          <path d={measured} className="cooling__measured" />

          {point ? (
            <g>
              <line x1={x(point.t)} x2={x(point.t)} y1={EDGE.top} y2={y(0)} className="cooling__cross" />
              <circle cx={x(point.t)} cy={y(point.plan)} r="4" className="cooling__dot cooling__dot--plan" />
              {point.measured !== null && <circle cx={x(point.t)} cy={y(point.measured)} r="5" className="cooling__dot" />}
            </g>
          ) : (
            <circle cx={x(last.t)} cy={y(last.measured)} r="5" className="cooling__dot" />
          )}
        </svg>
      )}
      {point && (
        <div
          className="cooling__tip"
          aria-hidden="true"
          style={{ left: x(point.t), translate: x(point.t) > width / 2 ? 'calc(-100% - 12px) 0' : '12px 0' }}
        >
          <strong>{clock(point.t)}</strong>
          {point.measured !== null && <span>Measured <b>{point.measured}°</b></span>}
          <span>Plan <b>{point.plan}°</b></span>
        </div>
      )}
    </div>
  );
};

/** The same day as numbers, one row an hour and one for now. */
export const CoolingTable = ({ lehr }: { lehr: Lehr }) => (
  <GlassTable
    size="sm"
    caption={`${lehr.name}, temperature through the day`}
    hideCaption
    rowKey="t"
    maxHeight={`${HEIGHT + 32}px`}
    rows={readings(lehr).filter((r) => r.t % 60 === 0 || r.t === NOW)}
    rowProps={(r) => ({ 'aria-selected': r.t === NOW })}
    columns={[
      { key: 't', header: 'Time', cell: (r) => (r.t === NOW ? `${clock(r.t)}, now` : clock(r.t)) },
      { key: 'plan', header: 'Plan', align: 'end', cell: (r) => `${r.plan}°` },
      { key: 'measured', header: 'Measured', align: 'end', cell: (r) => (r.measured === null ? 'To come' : `${r.measured}°`) },
    ]}
  />
);
