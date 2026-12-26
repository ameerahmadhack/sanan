'use client';
import { useEffect, useState, type FormEvent } from 'react';

const words = {
  en: { register: 'Create your account', login: 'Welcome back', who: 'How will you use Sana’ar Mata?', customer: 'I want to book', owner: 'I offer a service', name: 'Full name', phone: 'Phone number (WhatsApp)', email: 'Email', pass: 'Password (8 characters or more)', show: 'Show password', agree: 'I agree that my name and phone number may be used for bookings. If I offer a service, customers can see them.', go: 'Create account', in: 'Log in', wait: 'Please wait…', have: 'I already have an account', none: 'Create a new account', done: 'You are signed in. Your dashboard is coming in the next steps.', review: 'We will check your business before customers can see it.' },
  ha: { register: 'Buɗe asusunki', login: 'Barka da dawowa', who: 'Yaya za ki yi amfani da Sana’ar Mata?', customer: 'Ina son yin oda', owner: 'Ina da sana’a', name: 'Cikakken suna', phone: 'Lambar waya (WhatsApp)', email: 'Imel', pass: 'Kalmar sirri (haruffa 8 ko fiye)', show: 'Nuna kalmar sirri', agree: 'Na yarda a yi amfani da sunana da lambata wajen oda. Idan ina da sana’a, kwastomomi za su gan su.', go: 'Buɗe asusu', in: 'Shiga', wait: 'Ki ɗan jira…', have: 'Ina da asusu', none: 'Buɗe sabon asusu', done: 'Kin shiga. Shafinki yana zuwa a matakai na gaba.', review: 'Za mu tabbatar da sana’arki kafin kwastomomi su gan ta.' },
};

export default function AuthForm({ mode }: { mode: 'register' | 'login' }) {
  const [lang, setLang] = useState<'en' | 'ha'>('en');
  const [role, setRole] = useState<'customer' | 'owner'>('customer');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const t = words[lang];
  const reg = mode === 'register';
  useEffect(() => { if (new URLSearchParams(location.search).get('role') === 'owner') setRole('owner'); }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, role, mode }) });
      const out = await res.json();
      if (res.ok) setDone(true); else setError(out.error);
    } catch { setError('No connection. Check your network and try again.'); }
    setBusy(false);
  }

  return (
    <main className="auth" lang={lang}>
      <div className="side" />
      <div className="box">
        <div className="top"><a href="/">← Sana’ar Mata</a><button type="button" className="lang" onClick={() => setLang(lang === 'en' ? 'ha' : 'en')}>{lang === 'en' ? 'Hausa' : 'English'}</button></div>
        <h1>{reg ? t.register : t.login}</h1>
        {done ? <p className="ok" role="status">{t.done} {reg && role === 'owner' ? t.review : ''}</p> : (
          <form onSubmit={submit}>
            {reg && (<fieldset><legend>{t.who}</legend>{(['customer', 'owner'] as const).map((r) => (
              <label key={r} className={role === r ? 'role on' : 'role'}><input type="radio" name="kind" checked={role === r} onChange={() => setRole(r)} />{t[r]}</label>))}</fieldset>)}
            {reg && <label>{t.name}<input name="name" autoComplete="name" required maxLength={100} /></label>}
            {reg && <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" placeholder="0803 000 0000" required pattern="[0-9+ ]{10,18}" /></label>}
            <label>{t.email}<input name="email" type="email" autoComplete="email" required /></label>
            <label>{t.pass}<input name="password" type={show ? 'text' : 'password'} autoComplete={reg ? 'new-password' : 'current-password'} required minLength={reg ? 8 : 1} /></label>
            <label className="check"><input type="checkbox" checked={show} onChange={() => setShow(!show)} />{t.show}</label>
            {reg && <label className="check"><input type="checkbox" required />{t.agree}</label>}
            {error && <p className="err" role="alert">{error}</p>}
            <button className="btn" disabled={busy}>{busy ? t.wait : reg ? t.go : t.in}</button>
          </form>)}
        <p><a href={reg ? '/login' : '/register'}>{reg ? t.have : t.none}</a></p>
      </div>
    </main>
  );
}
