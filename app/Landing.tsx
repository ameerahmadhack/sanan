'use client';
import { useState } from 'react';

const copy = {
  en: { hi: 'Welcome, sister', h: 'Look your best for the days that matter', p: 'Find trusted women for henna, tailoring, hair, makeup, decoration and catering in Damaturu.', find: 'Find a service', join: 'List my business', login: 'Log in',
    occ: 'What are you preparing for?', cats: 'Choose a service', trust: 'Book with peace of mind', how: 'How it works', own: 'Your craft deserves to be seen', ownP: 'Show your work, set your prices and choose the hours that suit your home.', end: 'Your next celebration starts here' },
  ha: { hi: 'Sannu da zuwa, ’yar’uwa', h: 'Ki yi kyau a ranakun da suka fi muhimmanci', p: 'Nemo amintattun mata masu ƙunshi, ɗinki, kitso, kwalliya, ado da abinci a Damaturu.', find: 'Nemo sabis', join: 'Yi rajistar sana’ata', login: 'Shiga',
    occ: 'Me kike shirya wa?', cats: 'Zaɓi sabis', trust: 'Ki yi oda cikin kwanciyar hankali', how: 'Yadda yake aiki', own: 'Sana’arki ta cancanci a gan ta', ownP: 'Nuna aikinki, saka farashinki, ki zaɓi lokacin da ya dace da ke.', end: 'Shirin bikinki yana farawa a nan' },
};
const icons: Record<string, string> = {
  Henna: 'M12 21c-4 0-6-3-6-7V8m3 4V4m3 8V3m3 9V4m3 10V8M6 14c0 4 2 7 6 7s6-3 6-7M10 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  Tailoring: 'M9 3l3 3 3-3 5 4-3 4-1-1 2 11H6L8 10l-1 1-3-4z',
  Weaving: 'M8 3c8 4-8 8 0 12s0 4 0 6M16 3c-8 4 8 8 0 12s0 4 0 6',
  Makeup: 'M9 21V11h6v10zM10 11V6l4-3v8',
  Decoration: 'M12 12c-3-6 3-12 3-6M12 12c6-3 12 3 6 3M12 12c3 6-3 12-3 6M12 12c-6 3-12-3-6-3',
  Catering: 'M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7M4 20h16',
};
const hausa: Record<string, string> = { Henna: 'Ƙunshi', Tailoring: 'Ɗinki', Weaving: 'Kitso', Makeup: 'Kwalliya', Decoration: 'Ado', Catering: 'Abinci' };
const occasions = [['Biki', 'Wedding', 'Amarya and her friends'], ['Suna', 'Naming day', 'Welcome the baby in style'], ['Sallah', 'Eid', 'Book before the rush']];
const trust = [['Verified businesses', 'Only businesses we have checked appear in search.'], ['Honest reviews', 'Only customers with a completed booking can rate.'], ['You agree the time', 'The provider confirms or declines your request.']];
const steps = ['Search for a service', 'Choose a date and time', 'Wait for confirmation', 'Enjoy your day'];

function Mark({ size = 34, color = '#5B1048' }) {
  return (<svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true"><path fill={color} d="M100 10c30 30 30 60 0 84-30-24-30-54 0-84zm0 180c-30-30-30-60 0-84 30 24 30 54 0 84zM10 100c30-30 60-30 84 0-24 30-54 30-84 0zm180 0c-30 30-60 30-84 0 24-30 54-30 84 0z" /><circle cx="100" cy="100" r="9" fill="#C98A1B" /></svg>);
}

export default function Landing() {
  const [lang, setLang] = useState<'en' | 'ha'>('en');
  const t = copy[lang];
  return (
    <div lang={lang}>
      <header><a className="brand" href="#"><Mark />Sana’ar Mata</a>
        <span><button className="lang" onClick={() => setLang(lang === 'en' ? 'ha' : 'en')}>{lang === 'en' ? 'Hausa' : 'English'}</button><a href="/login">{t.login}</a></span></header>
      <main>
        <section className="hero">
          <div className="arch photo" style={{ backgroundImage: 'url(/images/hero.jpg), radial-gradient(circle,#ffffff33 2px,transparent 3px)', backgroundSize: 'cover, 24px 24px' }} />
          <div><p className="hi">{t.hi}</p><h1>{t.h}</h1><p>{t.p}</p>
            <div className="cta"><a className="btn" href="#services">{t.find}</a><a className="btn line" href="/register?role=owner">{t.join}</a></div></div>
        </section>
        <section><h2>{t.occ}</h2><div className="occ">{occasions.map(([ha, en, line]) => (<a key={ha} href="#services"><b>{ha}</b><span>{en}</span><small>{line}</small></a>))}</div></section>
        <section id="services"><h2>{t.cats}</h2><div className="cats">{Object.keys(icons).map((c) => (<a key={c} href={`/services?category=${c}`}><span className="pic" style={{ backgroundImage: `url(/images/${c.toLowerCase()}.jpg), url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#B5197A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[c]}"/></svg>`)}")` }} />{lang === 'ha' ? hausa[c] : c}</a>))}</div></section>
        <section><h2>{t.trust}</h2>{trust.map(([a, b]) => (<div className="trust" key={a}><Mark size={26} /><p><b>{a}</b><br />{b}</p></div>))}</section>
        <section><h2>{t.how}</h2><ol>{steps.map((s) => (<li key={s}>{s}</li>))}</ol></section>
        <section className="owner"><h2>{t.own}</h2><p>{t.ownP}</p><a className="btn gold" href="/register?role=owner">{t.join}</a></section>
        <section className="end"><h2>{t.end}</h2><a className="btn" href="/register">{t.find}</a></section>
      </main>
      <footer><Mark color="#FBEAF4" /><p>Sana’arki, Arzikinki<br /><small>Damaturu, Yobe State</small></p></footer>
    </div>
  );
}
