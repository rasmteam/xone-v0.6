import React from 'react';
import {
  KISH_GANTT_AXIS_TICKS,
  KISH_GANTT_ROWS,
  KISH_SCHEDULE,
  KISH_SCHEDULE_SPAN_DAYS,
  faDigits,
  kishDayOffset,
} from '../data/kishSchedule';

/**
 * Real Baran Kish design schedule (phases + main work packages).
 * Dates from the schedule PDF; completion percentages from the approved MPP:
 * assets/بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750 - A3.pdf
 * assets/بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750-مصوب.mpp
 */
export const ScheduleGantt: React.FC = () => {
  const total = KISH_SCHEDULE_SPAN_DAYS;

  return (
    <div className="xn-gantt-scroll">
      <div className="xn-gantt">
        <div className="xn-gantt-head">
          <div className="xn-gantt-head-label">فعالیت / بسته کاری</div>
          <div className="xn-gantt-axis" dir="ltr">
            {KISH_GANTT_AXIS_TICKS.map((tick) => {
              const pct = (kishDayOffset(tick) / total) * 100;
              return (
                <span key={tick} style={{ left: `${pct}%` }}>
                  {faDigits(tick.slice(0, 7))}
                </span>
              );
            })}
          </div>
        </div>

        {KISH_GANTT_ROWS.map((row) => {
          const start = kishDayOffset(row.start);
          const end = kishDayOffset(row.end);
          const left = (start / total) * 100;
          const width = Math.max(((end - start) / total) * 100, 1.4);
          const isPhase = row.kind === 'phase';
          const progress = Math.max(0, Math.min(100, row.percentComplete));

          return (
            <div key={row.id} className={`xn-gantt-row${isPhase ? ' is-phase' : ''}`}>
              <div className="xn-gantt-label">
                <span className="xn-gantt-title">{row.title}</span>
                <span className="xn-gantt-meta">
                  <span>{faDigits(row.durationDays)} روز</span>
                  <span>•</span>
                  <span>وزن {faDigits(row.weightPct)}٪</span>
                  <span>•</span>
                  <span className="xn-ltr">{faDigits(row.start)} تا {faDigits(row.end)}</span>
                  <span>•</span>
                  <span className="xn-gantt-pct">پیشرفت {faDigits(progress)}٪</span>
                </span>
              </div>
              <div className="xn-gantt-track" dir="ltr">
                {KISH_GANTT_AXIS_TICKS.map((tick) => (
                  <span
                    key={tick}
                    className="xn-gantt-gridline"
                    style={{ left: `${(kishDayOffset(tick) / total) * 100}%` }}
                  />
                ))}
                <span
                  className={`xn-gantt-bar${isPhase ? ' is-phase' : ''}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  title={`${row.title}: ${faDigits(row.start)} تا ${faDigits(row.end)} • پیشرفت ${faDigits(progress)}٪`}
                >
                  <span className="xn-gantt-bar-progress" style={{ width: `${progress}%` }} />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
