export async function handler(event) {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  try {
    const data = JSON.parse(event.body || '{}');
    const email = String(data.email || '');
    const message = String(data.message || '');
    if (!email.includes('@') || message.trim().length < 10) {
      return { statusCode: 400, body: JSON.stringify({ ok: false, error: 'Invalid input' }) };
    }
    return {
      statusCode: 200,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ok: true, received: true }),
    };
  } catch {
    return { statusCode: 400, body: JSON.stringify({ ok: false, error: 'Bad JSON' }) };
  }
}
