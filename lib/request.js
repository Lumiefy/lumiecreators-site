export const reply = (status, data) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

// Reads a form sent from this site. Returns { body } or { refused: Response }.
export async function readForm(request) {
  const origin = request.headers.get('origin'), host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  let from; try { from = new URL(origin).host; } catch {}
  if (!from || from !== host) return { refused: reply(403, { error: 'This form can only be sent from our website.' }) };
  if (!request.headers.get('content-type')?.includes('application/json')) return { refused: reply(415, { error: 'Please use the form on our website.' }) };
  const raw = await request.text();
  if (raw.length > 70000) return { refused: reply(413, { error: 'That’s too long. Please shorten your message.' }) };
  try { return { body: JSON.parse(raw) }; } catch { return { refused: reply(400, { error: 'Something went wrong. Please try again.' }) }; }
}
