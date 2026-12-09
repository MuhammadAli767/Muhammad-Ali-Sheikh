const netlifyOrigin = 'https://muhammad-ali-sheikh-portfolio.netlify.app';
const sources = new Map([
  [netlifyOrigin, netlifyOrigin],
  ['https://muhammadali767.github.io', 'https://muhammadali767.github.io/Muhammad-Ali-Sheikh/'],
]);
const fields = { name: 120, email: 254, subject: 180, message: 4000 };

export default async function contact(request) {
  const origin = request.headers.get('origin');
  const source = sources.get(origin);
  if (!source) return new Response(null, { status: 403 });

  const headers = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  };
  const reply = (status, message) => Response.json({ message }, { status, headers });

  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (request.method !== 'POST') return reply(405, 'Use POST to submit a message.');
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/x-www-form-urlencoded')) {
    return reply(415, 'Use URL-encoded form data.');
  }

  const body = await request.text();
  if (body.length > 65536) return reply(413, 'Message is too long.');
  const input = new URLSearchParams(body);
  if (input.get('bot-field')) return new Response(null, { status: 204, headers });

  const submission = new URLSearchParams({ 'form-name': 'portfolio-contact', 'bot-field': '', source });
  for (const [name, maxLength] of Object.entries(fields)) {
    const value = input.get(name)?.trim();
    if (!value || value.length > maxLength) return reply(400, 'Check the required fields and message length.');
    submission.set(name, value);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.get('email'))) {
    return reply(400, 'Enter a valid reply email address.');
  }

  try {
    const result = await fetch(`${netlifyOrigin}/contact-form.html`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: submission,
      signal: AbortSignal.timeout(8000),
    });
    if (result.ok) return reply(200, 'Your message was submitted.');
  } catch {
    return reply(502, 'The contact form service is temporarily unavailable.');
  }
  return reply(502, 'The contact form service did not accept the message.');
}
