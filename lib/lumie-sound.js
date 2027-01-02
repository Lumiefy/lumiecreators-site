// Plays one of Lumie's little sounds, never the same one twice in a row.
const COUNT = 10;
let last = 0, now;
export function lumieSpeak(volume = .7) {
  let n; do n = 1 + Math.floor(Math.random() * COUNT); while (n === last);
  last = n;
  try { now?.pause(); now = new Audio(`/lumie/${n}.mp3`); now.volume = volume; now.play().catch(() => {}); } catch {}
}
