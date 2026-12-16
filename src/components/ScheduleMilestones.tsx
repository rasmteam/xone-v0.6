import React from 'react';
import { KISH_MILESTONES, faDigits } from '../data/kishSchedule';

const iconFor = (kind: string, completed: boolean) => {
  if (kind === 'finish') return 'flag';
  if (completed) return 'check';
  return 'radio_button_checked';
};

/**
 * Real Baran Kish project milestones (dates from the milestones PDF; completion from the approved MPP):
 * assets/مایلستون‌های پروژه/مایلستون‌های پروژه باران کیش یک.pdf
 * assets/بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750-مصوب.mpp
 */
export const ScheduleMilestones: React.FC = () => (
  <div className="xn-ms-scroll">
    <div className="xn-ms-wrap" style={{ '--xn-cols': KISH_MILESTONES.length } as React.CSSProperties}>
      <div className="xn-ms-line" />
      <div className="xn-ms-list">
        {KISH_MILESTONES.map((m) => {
          const completed = m.percentComplete >= 100;
          const isFinal = m.kind === 'finish';
          const dotClass = isFinal ? ' is-final' : completed ? ' is-done' : ' is-planned';
          return (
            <div key={m.wbs} className={`xn-ms${isFinal ? ' is-final' : completed ? ' is-done' : ''}`}>
              <div className={`xn-ms-dot${dotClass}`}>
                <span className="material-symbols-outlined">{iconFor(m.kind, completed)}</span>
              </div>
              <div className="xn-ms-title">{m.title}</div>
              <div className="xn-ms-meta">
                <span className="xn-ms-wbs xn-ltr">{m.wbs}</span>
                <span className="xn-ms-date">{faDigits(m.date)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);
