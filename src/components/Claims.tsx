import { STRICT_GRADES } from '../data/grades';
import type { Claim } from '../data/types';
import { usePrefs } from '../state/prefs';
import { GradeBadge } from './GradeBadge';
import { SourceList } from './SourceRef';
import { Text } from './Text';

export function useVisible<T extends { grade: Claim['grade'] }>(items: T[]) {
  const { strict } = usePrefs();
  const visible = strict ? items.filter((c) => STRICT_GRADES.has(c.grade)) : items;
  return { visible, hidden: items.length - visible.length };
}

export function HiddenNote({ count }: { count: number }) {
  if (!count) return null;
  return <p className="hidden-note">«Faqat Qur'on va sahih» rejimida {count} ta ma'lumot yashirildi.</p>;
}

export function ClaimItem({ claim }: { claim: Claim }) {
  const { strict } = usePrefs();
  const views = strict ? claim.views?.filter((v) => STRICT_GRADES.has(v.grade)) : claim.views;
  return (
    <li className={`claim claim-${claim.grade}`} id={claim.id}>
      <div className="claim-head">
        <GradeBadge grade={claim.grade} />
        {claim.approximate && <span className="tag">taxminan</span>}
      </div>
      <p className="claim-text"><Text>{claim.text}</Text></p>
      {claim.note && <p className="claim-note"><Text>{claim.note}</Text></p>}
      {views && views.length > 0 && (
        <ol className="views" aria-label="Qarashlar">
          {views.map((v, i) => (
            <li key={i}>
              <GradeBadge grade={v.grade} /> <Text>{v.position}</Text>
              <span className="held-by"> — <Text>{v.held_by.join(', ')}</Text></span>
              {v.evidence && <p className="claim-note">{v.evidence}</p>}
            </li>
          ))}
        </ol>
      )}
      <SourceList sources={claim.sources} />
    </li>
  );
}

export function Claims({ claims }: { claims: Claim[] }) {
  const { visible, hidden } = useVisible(claims);
  return (
    <>
      {visible.length > 0 && <ul className="claims">{visible.map((c, i) => <ClaimItem key={c.id ?? i} claim={c} />)}</ul>}
      <HiddenNote count={hidden} />
    </>
  );
}
