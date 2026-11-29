export async function handler(event) {
  if (event.httpMethod === 'GET') {
    return { statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ comments: [] }) };
  }
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  try {
    const data = JSON.parse(event.body || '{}');
    const message = String(data.message || '');
    if (message.trim().length < 3 || message.length > 500) {
      return { statusCode: 400, body: JSON.stringify({ ok: false, error: 'Invalid comment' }) };
    }
    return {
      statusCode: 202,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ok: true, status: 'pending-moderation' }),
    };
  } catch {
    return { statusCode: 400, body: JSON.stringify({ ok: false, error: 'Bad JSON' }) };
  }
}
