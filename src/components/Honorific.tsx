/** Ism + hurmat iborasi; Muhammad uchun ﷺ belgisi. */
export function NameWithHonorific({ name, honorific, id }: { name: string; honorific: string; id: string }) {
  if (id === 'muhammad') return <>{name} <span className="saw" lang="ar">ﷺ</span></>;
  return <>{name}{honorific && <span className="honorific"> {honorific}</span>}</>;
}
