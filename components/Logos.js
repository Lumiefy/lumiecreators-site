import { clients } from '../lib/clients.js';

// Client logos that scroll sideways without end: dark logos on ivory, pale ones on black.
// The list is repeated so the loop has no gap. Only the first copy is read out.
function Row({ logos, back }) {
  return (
    <div className={'logos' + (back ? ' back' : ' inv')}>
      <ul>{[0, 1, 2, 3].flatMap(n => logos.map(c => <li key={n + c.logo} aria-hidden={n > 0 || undefined}><img src={`/logos/${c.logo}.webp`} alt={n ? '' : c.name} width={c.width} height="240" loading="lazy" /></li>))}</ul>
    </div>
  );
}

export default function Logos() {
  return <><Row logos={clients.filter(c => !c.light)} /><Row logos={clients.filter(c => c.light)} back /></>;
}
