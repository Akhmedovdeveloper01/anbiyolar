import { Link } from 'react-router-dom';
import { useTitle } from '../state/prefs';

export function NotFound() {
  useTitle('Sahifa topilmadi — Anbiyolar');
  return (
    <div className="wrap narrow">
      <h1>Sahifa topilmadi</h1>
      <p><Link to="/">Bosh sahifaga qaytish</Link></p>
    </div>
  );
}
