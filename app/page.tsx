'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MoveRight,
  Phone,
  Scissors,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabase';

const AtelierScene = dynamic(() => import('@/components/atelier-scene'), { ssr: false });

const denimLooks = [
  {
    title: 'Indigo essentiel',
    detail: 'Silhouette 01 · Denim brut',
    image: 'https://images.pexels.com/photos/32117171/pexels-photo-32117171.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
    alt: 'Silhouette mode contemporaine en denim bleu dans un studio',
  },
  {
    title: 'Ligne de lumière',
    detail: 'Silhouette 02 · Denim sculpté',
    image: 'https://images.pexels.com/photos/33388006/pexels-photo-33388006.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
    alt: 'Modèle vêtue d’une silhouette mode contemporaine en studio',
  },
  {
    title: 'Bleu signature',
    detail: 'Silhouette 03 · Pièce manifeste',
    image: 'https://images.pexels.com/photos/17968643/pexels-photo-17968643.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
    alt: 'Silhouette en tenue denim avec une attitude éditoriale',
  },
];

const craftPillars = [
  {
    number: '01',
    title: 'Couture féminine',
    description: 'Des lignes qui épousent le mouvement, pensées pour révéler la présence et la singularité de chaque femme.',
  },
  {
    number: '02',
    title: 'Couture masculine',
    description: 'Une précision architecturale et des volumes maîtrisés pour une élégance contemporaine, sans rigidité.',
  },
  {
    number: '03',
    title: 'Créations sur mesure',
    description: 'Un dialogue intime entre la matière, l’occasion et la personne qui portera la pièce longtemps.',
  },
];

const requestTypes = ['Sur mesure', 'Collection Denim', 'Couture féminine', 'Couture masculine', 'Collaboration'];

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLook, setActiveLook] = useState(0);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');

  useEffect(() => {
    let context: { revert: () => void } | undefined;
    let gsap: typeof import('gsap').gsap | undefined;

    void import('gsap').then(({ gsap: loadedGsap }) => {
      gsap = loadedGsap;
      if (!pageRef.current) return;
      context = gsap.context(() => {
        gsap?.fromTo('.hero-reveal', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out' });
        gsap?.fromTo('.hero-logo', { opacity: 0, scale: 0.88, rotate: -3 }, { opacity: 1, scale: 1, rotate: 0, duration: 1.4, delay: 0.2, ease: 'power3.out' });
      }, pageRef);
    });

    return () => context?.revert();
  }, []);

  const changeLook = (direction: number) => {
    setActiveLook((current) => (current + direction + denimLooks.length) % denimLooks.length);
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('sending');
    const form = new FormData(event.currentTarget);
    const supabase = getSupabaseClient();

    if (!supabase) {
      setFormStatus('error');
      return;
    }

    const { error } = await supabase.from('contact_requests').insert({
      name: String(form.get('name') ?? '').trim(),
      email: String(form.get('email') ?? '').trim(),
      phone: String(form.get('phone') ?? '').trim() || null,
      request_type: String(form.get('request_type') ?? 'Sur mesure'),
      message: String(form.get('message') ?? '').trim(),
    });

    setFormStatus(error ? 'error' : 'success');
    if (!error) event.currentTarget.reset();
  };

  return (
    <div ref={pageRef} className="overflow-hidden bg-[#07111d] text-[#f8f1e7]">
      <header className="fixed inset-x-0 top-0 z-50 px-5 py-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-white/10 bg-[#07111d]/75 px-5 py-3.5 backdrop-blur-xl sm:px-7">
          <a href="#accueil" className="flex items-center gap-3" aria-label="DOGUISSIMI, retour à l'accueil">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c99a45]/70 font-display text-lg text-[#e4c27f]">D</span>
            <span className="hidden text-[10px] font-bold tracking-[0.28em] text-[#f1dfc2] sm:block">DOGUISSIMI</span>
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
            {[
              ['La Maison', '#histoire'],
              ['Créatrice', '#creatrice'],
              ['Denim', '#denim'],
              ['Savoir-faire', '#creations'],
            ].map(([label, href]) => (
              <a key={href} href={href} className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f1dfc2]/70 transition-colors hover:text-[#e4c27f]">
                {label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#f1dfc2] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#102542] transition-all hover:bg-[#e4c27f] sm:flex">
            Prendre rendez-vous <ArrowUpRight size={13} />
          </a>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="rounded-full border border-[#f1dfc2]/20 p-2 text-[#f1dfc2] lg:hidden" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mx-auto mt-2 max-w-[1440px] rounded-3xl border border-white/10 bg-[#102542]/95 p-5 backdrop-blur-xl lg:hidden" aria-label="Navigation mobile">
            {[
              ['La Maison', '#histoire'],
              ['Créatrice', '#creatrice'],
              ['Denim', '#denim'],
              ['Savoir-faire', '#creations'],
              ['Contact', '#contact'],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-white/10 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#f1dfc2] last:border-0">
                {label} <ArrowUpRight size={14} className="text-[#e4c27f]" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="accueil" className="hero-denim relative min-h-[760px] overflow-hidden border-b border-white/10 bg-[#102542] px-5 pb-16 pt-36 sm:px-8 lg:min-h-screen lg:px-12 lg:pb-20 lg:pt-44">
          <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#28527d]/25 blur-[100px]" />
          <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#c99a45]/15 blur-[110px]" />
          <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <div className="max-w-2xl">
              <div className="hero-reveal eyebrow mb-6">Maison de couture · Cotonou</div>
              <h1 className="hero-reveal font-display text-[clamp(4rem,10vw,9.5rem)] leading-[0.82] text-[#f8f1e7]">
                L&apos;élégance
                <span className="block pl-[12%] text-[#c99a45]">de se</span>
                <span className="block">distinguer.</span>
              </h1>
              <p className="hero-reveal mt-8 max-w-md text-sm leading-7 text-[#f1dfc2]/70 sm:text-base">
                DOGUISSIMI imagine des silhouettes qui ne cherchent pas à se fondre. Des pièces pensées comme une signature, dessinées pour celles et ceux qui avancent avec intention.
              </p>
              <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
                <a href="#denim" className="group flex items-center gap-3 rounded-full bg-[#c99a45] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#07111d] transition-transform hover:-translate-y-1">
                  Découvrir la collection <ArrowDownRight size={15} className="transition-transform group-hover:rotate-[-45deg]" />
                </a>
                <a href="#histoire" className="flex items-center gap-2 px-3 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#f1dfc2]/75 transition-colors hover:text-[#e4c27f]">
                  Entrer dans l&apos;histoire <MoveRight size={15} />
                </a>
              </div>
            </div>
            <div className="hero-logo relative mx-auto h-[390px] w-full max-w-[570px] lg:h-[560px]">
              <div className="absolute inset-[12%] rounded-full border border-[#c99a45]/30 shadow-[0_0_100px_rgba(201,154,69,0.16)]" />
              <div className="absolute inset-[22%] rounded-full border border-[#f1dfc2]/15" />
              <div className="absolute inset-0 z-10"><AtelierScene /></div>
              <img src="/Doguissimi_logo_or_transparent_4000px.png" alt="DOGUISSIMI — Maison de Couture" className="absolute inset-[14%] z-[15] h-[62%] w-[72%] object-contain mix-blend-screen opacity-95" />
              <div className="absolute inset-x-[10%] bottom-[10%] z-20 rounded-full border border-[#c99a45]/30 bg-[#07111d]/60 px-4 py-2 text-center backdrop-blur-sm">
                <span className="text-[9px] font-bold uppercase tracking-[0.34em] text-[#e4c27f]">D · Maison de couture</span>
              </div>
            </div>
          </div>
          <div className="relative z-10 mx-auto mt-12 flex max-w-[1440px] items-end justify-between border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.18em] text-[#f1dfc2]/45 lg:mt-4">
            <span>01 — 04</span>
            <span className="hidden sm:block">Créé avec intention · Porté avec présence</span>
            <a href="#histoire" className="flex items-center gap-2 text-[#e4c27f]"><ArrowDown size={14} /> Défiler</a>
          </div>
        </section>

        <div className="overflow-hidden border-b border-[#102542]/10 bg-[#f1dfc2] py-4 text-[#102542]">
          <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.24em]">
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="flex items-center gap-8">
                <span>Distinguish yourself</span><span className="text-[#c99a45]">✦</span><span>Maison de couture</span><span className="text-[#c99a45]">✦</span><span>Made in Cotonou</span><span className="text-[#c99a45]">✦</span><span>L&apos;élégance de se distinguer</span><span className="text-[#c99a45]">✦</span>
              </div>
            ))}
          </div>
        </div>

        <section id="histoire" className="bg-[#f8f1e7] px-5 py-24 text-[#102542] sm:px-8 lg:px-12 lg:py-36">
          <div className="mx-auto grid max-w-[1240px] gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-28">
            <div>
              <div className="eyebrow !text-[#a8792e]">01 · La Maison</div>
              <h2 className="font-display mt-6 max-w-sm text-5xl leading-[0.94] sm:text-7xl">Une différence qui se porte.</h2>
              <div className="mt-14 text-[10px] font-bold uppercase tracking-[0.18em] text-[#102542]/55">
                Le nom est une déclaration
              </div>
            </div>
            <div className="max-w-2xl lg:pt-14">
              <p className="font-display text-3xl leading-[1.15] text-[#102542] sm:text-5xl">« Distingue-moi parmi tant d&apos;autres. »</p>
              <p className="mt-8 max-w-xl text-base leading-8 text-[#102542]/65">
                DOGUISSIMI est née d&apos;une conviction simple : l&apos;habit ne doit pas seulement habiller, il doit révéler. Derrière chaque ligne, il y a le regard d&apos;Annabelle Sodji, sa patience et la force tranquille de celles et ceux qui continuent à créer, même quand le chemin demande plus de courage.
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#102542]/65">
                Depuis près de sept ans, son parcours se construit entre stylisme, modélisme, illustration DAO, création de motifs et confection. Une expertise nourrie par les difficultés traversées, la persévérance et une foi profonde en Dieu — une foi qui donne du sens au geste et de la hauteur à la vision.
              </p>
              <div className="mt-10 grid gap-6 border-t border-[#102542]/15 pt-7 sm:grid-cols-3">
                <div><div className="font-display text-4xl text-[#c99a45]">06+</div><div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#102542]/55">Années de création</div></div>
                <div><div className="font-display text-4xl text-[#c99a45]">3D</div><div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#102542]/55">Nouvelles dimensions</div></div>
                <div><div className="font-display text-4xl text-[#c99a45]">01</div><div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#102542]/55">Signature singulière</div></div>
              </div>
            </div>
          </div>
        </section>

        <section id="creatrice" className="relative overflow-hidden bg-[#102542] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#193558]/50 to-transparent" />
          <div className="relative z-10 mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div className="relative mx-auto w-full max-w-[470px]">
              <div className="absolute -left-4 -top-4 h-20 w-20 border-l border-t border-[#c99a45]" />
              <div className="group relative aspect-[4/5] overflow-hidden bg-[#193558]">
                <img className="image-editorial h-full w-full object-cover opacity-75" src="https://images.pexels.com/photos/6665073/pexels-photo-6665073.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900" alt="Détail des mains d'une créatrice ajustant une pièce en atelier" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111d]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f1dfc2]/70">L&apos;atelier</span>
                  <Scissors size={18} className="text-[#e4c27f]" />
                </div>
              </div>
              <div className="absolute -bottom-5 -right-5 flex h-28 w-28 items-center justify-center rounded-full bg-[#c99a45] text-center text-[9px] font-bold uppercase leading-4 tracking-[0.14em] text-[#07111d]">Annabelle<br />Sodji</div>
            </div>
            <div>
              <div className="eyebrow">02 · La créatrice</div>
              <h2 className="font-display mt-6 text-5xl leading-[0.92] text-[#f8f1e7] sm:text-7xl">Le geste avant<br /><span className="text-[#c99a45]">la tendance.</span></h2>
              <p className="mt-8 max-w-xl text-base leading-8 text-[#f1dfc2]/65">Styliste-modéliste, conceptrice 3D et créatrice de mode, Annabelle Sodji imagine des vêtements à la croisée du savoir-faire artisanal et des outils d&apos;aujourd&apos;hui.</p>
              <blockquote className="mt-10 flex gap-4 border-l border-[#c99a45] pl-5 text-xl leading-7 text-[#f1dfc2] sm:text-2xl"><Sparkles className="mt-1 shrink-0 text-[#e4c27f]" size={19} /><span>« Chaque création est une façon de dire qui l&apos;on est, sans avoir à parler. »</span></blockquote>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a href="https://www.linkedin.com/in/annabelle-sodji-298241221/" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-[#f1dfc2]/20 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f1dfc2] transition-colors hover:border-[#e4c27f] hover:text-[#e4c27f]">Voir son parcours <Linkedin size={14} /></a>
                <span className="text-[10px] uppercase tracking-[0.15em] text-[#f1dfc2]/40">Cotonou · Bénin</span>
              </div>
            </div>
          </div>
        </section>

        <section id="denim" className="bg-[#f1dfc2] px-5 py-24 text-[#102542] sm:px-8 lg:px-12 lg:py-36">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div><div className="eyebrow !text-[#a8792e]">03 · Collection Denim</div><h2 className="font-display mt-5 max-w-xl text-5xl leading-[0.92] sm:text-7xl">Le bleu,<br /><span className="text-[#c99a45]">autrement.</span></h2></div>
              <p className="max-w-xs text-sm leading-6 text-[#102542]/60">Une première collection où le denim quitte le quotidien pour devenir une matière de caractère, sculptée par la lumière et le mouvement.</p>
            </div>
            <div className="relative mt-14 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="group relative min-h-[520px] overflow-hidden bg-[#102542] sm:min-h-[650px]">
                <img className="image-editorial absolute inset-0 h-full w-full object-cover" src={denimLooks[activeLook].image} alt={denimLooks[activeLook].alt} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111d]/85 via-transparent to-[#07111d]/10" />
                <div className="absolute left-6 top-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f1dfc2]"><span className="h-2 w-2 rounded-full bg-[#c99a45]" /> Lookbook immersif</div>
                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4 text-[#f8f1e7]"><div><div className="eyebrow">{denimLooks[activeLook].detail}</div><h3 className="font-display mt-2 text-4xl sm:text-5xl">{denimLooks[activeLook].title}</h3></div><span className="font-display text-5xl text-[#e4c27f]">0{activeLook + 1}</span></div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {denimLooks.map((look, index) => (
                  <button key={look.title} type="button" onClick={() => setActiveLook(index)} className={`group relative min-h-[178px] overflow-hidden text-left transition-all lg:min-h-0 lg:flex-1 ${activeLook === index ? 'ring-2 ring-[#c99a45] ring-offset-4 ring-offset-[#f1dfc2]' : ''}`}>
                    <img className="image-editorial absolute inset-0 h-full w-full object-cover" src={look.image} alt={look.alt} />
                    <div className="absolute inset-0 bg-[#102542]/55 transition-colors group-hover:bg-[#102542]/35" />
                    <div className="relative flex h-full min-h-[178px] flex-col justify-between p-5 text-[#f8f1e7]"><span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e4c27f]">0{index + 1}</span><span className="font-display text-3xl">{look.title}</span></div>
                  </button>
                ))}
                <div className="flex items-center justify-between border-t border-[#102542]/20 pt-5"><span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#102542]/55">Naviguer dans les silhouettes</span><div className="flex gap-2"><button type="button" onClick={() => changeLook(-1)} className="rounded-full border border-[#102542]/25 p-2 transition-colors hover:bg-[#102542] hover:text-[#f1dfc2]" aria-label="Look précédent"><ChevronLeft size={16} /></button><button type="button" onClick={() => changeLook(1)} className="rounded-full border border-[#102542]/25 p-2 transition-colors hover:bg-[#102542] hover:text-[#f1dfc2]" aria-label="Look suivant"><ChevronRight size={16} /></button></div></div>
              </div>
            </div>
          </div>
        </section>

        <section id="creations" className="bg-[#07111d] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"><div><div className="eyebrow">04 · Nos créations</div><h2 className="font-display mt-5 text-5xl leading-[0.93] sm:text-7xl">Le vêtement<br /><span className="text-[#c99a45]">comme langage.</span></h2></div><p className="max-w-lg text-base leading-8 text-[#f1dfc2]/60 lg:pt-12">Du premier dessin à la dernière finition, DOGUISSIMI construit des silhouettes qui dialoguent avec le corps et la personnalité. Chaque commande est une rencontre, chaque pièce un récit.</p></div>
            <div className="mt-16 grid border-t border-white/15 sm:grid-cols-3">{craftPillars.map((pillar) => <article key={pillar.number} className="group border-b border-white/15 py-8 sm:border-b-0 sm:border-r sm:px-7 sm:first:pl-0 sm:last:border-r-0"><div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[0.18em] text-[#c99a45]">{pillar.number}</span><ArrowUpRight size={16} className="text-[#f1dfc2]/30 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#e4c27f]" /></div><h3 className="font-display mt-16 text-3xl text-[#f8f1e7]">{pillar.title}</h3><p className="mt-5 text-sm leading-7 text-[#f1dfc2]/55">{pillar.description}</p></article>)}</div>
            <div className="mt-20 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"><div className="group relative min-h-[390px] overflow-hidden bg-[#193558]"><img className="image-editorial absolute inset-0 h-full w-full object-cover" src="https://images.pexels.com/photos/4622210/pexels-photo-4622210.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900" alt="Main sélectionnant des échantillons de tissus dans un atelier" /><div className="absolute inset-0 bg-gradient-to-t from-[#07111d] via-transparent to-transparent" /><div className="absolute bottom-6 left-6"><div className="eyebrow">La matière comme point de départ</div><p className="mt-3 font-display text-3xl text-[#f8f1e7]">Toucher. Dessiner.<br />Transformer.</p></div></div><div className="flex flex-col justify-between bg-[#102542] p-7 sm:p-10"><div><MessageCircle className="text-[#e4c27f]" size={22} /><h3 className="font-display mt-8 text-4xl leading-none text-[#f8f1e7]">Votre pièce<br /><span className="text-[#c99a45]">commence ici.</span></h3><p className="mt-6 max-w-sm text-sm leading-7 text-[#f1dfc2]/60">Une occasion particulière, une idée précise ou simplement l&apos;envie d&apos;échanger ? Parlons de ce que vous souhaitez porter.</p></div><a href="#contact" className="mt-12 flex items-center justify-between border-b border-[#f1dfc2]/20 pb-4 text-xs font-bold uppercase tracking-[0.15em] text-[#f1dfc2] transition-colors hover:text-[#e4c27f]">Parler de votre projet <ArrowUpRight size={16} /></a></div></div>
          </div>
        </section>

        <section id="contact" className="bg-[#f8f1e7] px-5 py-24 text-[#102542] sm:px-8 lg:px-12 lg:py-36">
          <div className="mx-auto grid max-w-[1240px] gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-28">
            <div><div className="eyebrow !text-[#a8792e]">05 · Sur mesure</div><h2 className="font-display mt-5 text-5xl leading-[0.92] sm:text-7xl">Écrivons<br /><span className="text-[#c99a45]">la suite.</span></h2><p className="mt-7 max-w-sm text-sm leading-7 text-[#102542]/60">Partagez votre intention. La Maison vous répondra pour imaginer la prochaine étape, avec attention et précision.</p><div className="mt-12 space-y-5 text-sm text-[#102542]/65"><div className="flex items-center gap-3"><MapPin size={16} className="text-[#c99a45]" /> Cotonou, Bénin</div><a href="tel:+2290151823613" className="flex items-center gap-3 transition-colors hover:text-[#a8792e]"><Phone size={16} className="text-[#c99a45]" /> +229 01 51 82 36 13</a><div className="flex items-center gap-3"><Mail size={16} className="text-[#c99a45]" /> Réponse personnalisée sous 48h</div><a href="https://www.linkedin.com/in/annabelle-sodji-298241221/" target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-[#a8792e]"><Linkedin size={16} className="text-[#c99a45]" /> LinkedIn de la créatrice</a></div><div className="mt-10 flex gap-3"><a href="#contact" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#102542]/20 transition-colors hover:bg-[#102542] hover:text-[#f1dfc2]" aria-label="Nous contacter sur WhatsApp"><MessageCircle size={16} /></a><a href="#contact" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#102542]/20 transition-colors hover:bg-[#102542] hover:text-[#f1dfc2]" aria-label="Instagram DOGUISSIMI"><Instagram size={16} /></a></div></div>
            <form onSubmit={handleContactSubmit} className="rounded-[2px] border border-[#102542]/15 bg-white/45 p-6 sm:p-9"><div className="grid gap-6 sm:grid-cols-2"><label className="block"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#102542]/60">Votre nom</span><input name="name" required minLength={2} maxLength={120} className="mt-3 w-full border-0 border-b border-[#102542]/25 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#102542]/35 focus:border-[#c99a45]" placeholder="Prénom Nom" /></label><label className="block"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#102542]/60">Votre email</span><input type="email" name="email" required maxLength={240} className="mt-3 w-full border-0 border-b border-[#102542]/25 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#102542]/35 focus:border-[#c99a45]" placeholder="vous@exemple.com" /></label></div><div className="mt-7 grid gap-6 sm:grid-cols-2"><label className="block"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#102542]/60">Téléphone / WhatsApp</span><input name="phone" maxLength={40} className="mt-3 w-full border-0 border-b border-[#102542]/25 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#102542]/35 focus:border-[#c99a45]" placeholder="+229 ..." /></label><label className="block"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#102542]/60">Votre projet</span><select name="request_type" defaultValue="Sur mesure" className="mt-3 w-full border-0 border-b border-[#102542]/25 bg-transparent px-0 py-3 text-sm outline-none focus:border-[#c99a45]">{requestTypes.map((type) => <option key={type}>{type}</option>)}</select></label></div><label className="mt-7 block"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#102542]/60">Votre message</span><textarea name="message" required minLength={10} maxLength={4000} rows={4} className="mt-3 w-full resize-none border-0 border-b border-[#102542]/25 bg-transparent px-0 py-3 text-sm leading-6 outline-none placeholder:text-[#102542]/35 focus:border-[#c99a45]" placeholder="Parlez-nous de votre envie, de votre occasion ou de votre idée..." /></label><div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><button type="submit" disabled={formStatus === 'sending'} className="group flex items-center justify-center gap-3 rounded-full bg-[#102542] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#f1dfc2] transition-all hover:bg-[#193558] disabled:cursor-wait disabled:opacity-60">{formStatus === 'sending' ? 'Envoi en cours' : 'Envoyer ma demande'} {formStatus === 'success' ? <Check size={15} /> : <Send size={14} className="transition-transform group-hover:translate-x-1" />}</button>{formStatus === 'success' && <span className="text-xs text-[#3b6b56]">Votre demande a bien été transmise à la Maison.</span>}{formStatus === 'error' && <span className="text-xs text-[#9b493f]">Impossible d&apos;envoyer pour le moment. Réessayez ou contactez la Maison directement.</span>}</div></form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#07111d] px-5 py-10 sm:px-8 lg:px-12"><div className="mx-auto flex max-w-[1240px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"><div><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c99a45] font-display text-xl text-[#e4c27f]">D</div><span className="text-xs font-bold tracking-[0.28em] text-[#f1dfc2]">DOGUISSIMI</span></div><p className="mt-5 text-xs text-[#f1dfc2]/45">Maison de couture · Cotonou, Bénin</p></div><div className="text-left sm:text-right"><p className="font-display text-2xl text-[#c99a45]">L&apos;élégance de se distinguer.</p><p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-[#f1dfc2]/35">© {new Date().getFullYear()} DOGUISSIMI. Tous droits réservés.</p></div></div></footer>
    </div>
  );
}
