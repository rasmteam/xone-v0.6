import React from 'react';
import { KISH_MILESTONES, faDigits } from '../data/kishSchedule';

const iconFor = (kind: string) => {
  if (kind === 'start') return 'play_arrow';
  if (kind === 'finish') return 'flag';
  return 'radio_button_checked';
};

/**
 * Real Baran Kish project milestones transcribed from:
 * assets/مایلستون‌های پروژه/مایلستون‌های پروژه باران کیش یک.pdf
 */
export const ScheduleMilestones: React.FC = () => (
  <div className="xn-ms-scroll">
    <div className="xn-ms-wrap" style={{ '--xn-cols': KISH_MILESTONES.length } as React.CSSProperties}>
      <div className="xn-ms-line" />
      <div className="xn-ms-list">
        {KISH_MILESTONES.map((m) => (
          <div
            key={m.wbs}
            className={`xn-ms${m.kind === 'finish' ? ' is-final' : m.kind === 'start' ? ' is-start' : ''}`}
          >
            <div
              className={`xn-ms-dot${m.kind === 'finish' ? ' is-final' : m.kind === 'start' ? ' is-start' : ' is-planned'}`}
            >
              <span className="material-symbols-outlined">{iconFor(m.kind)}</span>
            </div>
            <div className="xn-ms-title">{m.title}</div>
            <div className="xn-ms-meta">
              <span className="xn-ms-wbs xn-ltr">{m.wbs}</span>
              <span className="xn-ms-date">{faDigits(m.date)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
