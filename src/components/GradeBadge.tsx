import { GRADES } from '../data/grades';
import type { Grade } from '../data/types';

export function GradeBadge({ grade }: { grade: Grade }) {
  const g = GRADES[grade];
  return (
    <span className={`grade grade-${grade}`} title={g.desc}>
      <span aria-hidden="true">{g.icon}</span> {g.label}
    </span>
  );
}
