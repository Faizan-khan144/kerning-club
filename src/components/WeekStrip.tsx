import { dayKey } from '../game/day';
import type { Store } from '../game/storage';

interface WeekStripProps {
  store: Store;
  today: Date;
}

const INITIALS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function WeekStrip({ store, today }: WeekStripProps) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (6 - index));
    const record = store.days[dayKey(date)];
    return {
      key: dayKey(date),
      initial: INITIALS[date.getDay()] ?? '?',
      dayNumber: date.getDate(),
      record,
      isToday: dayKey(date) === dayKey(today),
    };
  });

  return (
    <div className="week">
      {days.map((day) => (
        <div
          className={`week__day${day.record ? ' is-played' : ''}${day.isToday ? ' is-today' : ''}`}
          key={day.key}
          title={day.record ? `${day.key} · ${day.record.score}/100` : `${day.key} · unplayed`}
        >
          <span className="week__label">{day.initial}</span>
          <span className="week__cell">
            {day.record ? <b className="num">{day.record.score}</b> : <i aria-hidden="true" />}
          </span>
          <span className="week__date mono">{String(day.dayNumber).padStart(2, '0')}</span>
        </div>
      ))}
    </div>
  );
}
