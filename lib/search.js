// True when every word typed appears somewhere in the text. Accents and capitals don't matter.
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase();
export const finds = (search, parts) => { const all = plain(parts.filter(Boolean).join(' ')); return plain(search).split(/[\s,@]+/).every(w => all.includes(w)); };
