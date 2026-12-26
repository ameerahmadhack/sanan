import { NextResponse } from 'next/server';

// Runs on the server only, so the API key never reaches the browser
async function call(route: string, body: object) {
  const res = await fetch(`${process.env.SANAAR_API_URL}?r=${route}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-API-Key': process.env.SANAAR_API_KEY ?? '' }, body: JSON.stringify(body), cache: 'no-store' });
  return { ok: res.ok, status: res.status, data: await res.json() };
}

export async function POST(req: Request) {
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return NextResponse.json({ error: 'Not allowed' }, { status: 403 });
  try {
    const { mode, name, phone, email, password, role } = await req.json();
    if (mode === 'register') {
      const made = await call('register', { name, phone, email, password, role });
      if (!made.ok) return NextResponse.json(made.data, { status: made.status });
    }
    const log = await call('login', { email, password });
    if (!log.ok) return NextResponse.json(log.data, { status: log.status });
    const out = NextResponse.json({ name: log.data.name, role: log.data.role });
    out.cookies.set('sm_token', log.data.token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 604800 });
    return out;
  } catch {
    return NextResponse.json({ error: 'The service is unavailable. Try again shortly.' }, { status: 502 });
  }
}
