import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import Magnetic from '@/components/code/effects/Magnetic';

const GalaxyCenter = lazy(() => import('@/components/code/effects/GalaxyCenter'));

export default function Hero() {
  const titleRef          = useRef<HTMLHeadingElement>(null);
  const taglineRef        = useRef<HTMLDivElement>(null);
  const subtitleRef       = useRef<HTMLDivElement>(null);
  const ctaRef            = useRef<HTMLAnchorElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [subtitleText, setSubtitleText] = useState('');
  const subtitleFull = 'Tu negocio orbitando en el universo digital';

  // Title letters burst in
  useEffect(() => {
    const letters = titleRef.current?.querySelectorAll('.letter');
    if (!letters) return;
    gsap.set(letters, { opacity: 0, scale: 0, filter: 'blur(10px) brightness(3)' });
    gsap.to(letters, {
      opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)',
      duration: 0.9, stagger: 0.03, ease: 'expo.out', delay: 0.35,
    });
  }, []);

  // Tagline fade
  useEffect(() => {
    if (!taglineRef.current) return;
    gsap.to(taglineRef.current, { opacity: 1, duration: 0.7, delay: 0.15, ease: 'power2.out' });
  }, []);

  // Subtitle typing
  useEffect(() => {
    const t = setTimeout(() => {
      let i = 0;
      const iv = setInterval(() => {
        if (i <= subtitleFull.length) { setSubtitleText(subtitleFull.slice(0, i)); i++; }
        else clearInterval(iv);
      }, 32);
      return () => clearInterval(iv);
    }, 1150);
    return () => clearTimeout(t);
  }, []);

  // Subtitle block fade
  useEffect(() => {
    if (!subtitleRef.current) return;
    gsap.to(subtitleRef.current, { opacity: 1, duration: 0.7, delay: 1.1, ease: 'power2.out' });
  }, []);

  // CTA button fade in from bottom
  useEffect(() => {
    if (!ctaRef.current) return;
    gsap.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6, delay: 1.9, ease: 'power3.out' });
  }, []);

  // Scroll indicator fade
  useEffect(() => {
    if (!scrollIndicatorRef.current) return;
    gsap.to(scrollIndicatorRef.current, { opacity: 1, duration: 0.7, delay: 2.3, ease: 'power2.out' });
  }, []);

  const titleLine1 = 'CREAMOS';
  const titleLine2 = 'PÁGINAS WEB';

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-between px-6 overflow-hidden py-0">

      {/* Galaxy 3D — full section background */}
      <Suspense fallback={null}>
        <GalaxyCenter />
      </Suspense>

      {/* Subtle top gradient so header text is readable */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: [
            'linear-gradient(to bottom, rgba(5,5,8,0.55) 0%, transparent 22%)',
            'radial-gradient(ellipse 70% 40% at 50% 58%, transparent 0%, rgba(5,5,8,0.25) 60%, rgba(5,5,8,0.60) 100%)',
          ].join(', '),
        }}
      />

      {/* ── TOP: tagline + title + subtitle ───────────────────────────────── */}
      <div className="relative z-10 text-center max-w-5xl mx-auto w-full pt-32">
        {/* Tagline */}
        <div ref={taglineRef} className="opacity-0 mb-6">
          <span className="text-xs md:text-sm tracking-[0.3em] text-space-text-secondary uppercase">
            Agencia de diseño y desarrollo web en Gualeguay, Entre Ríos
          </span>
        </div>

        {/* Main title — two lines */}
        <h1
          ref={titleRef}
          className="font-display font-bold text-space-text mb-4 leading-tight"
          style={{ perspective: '1000px', fontSize: 'clamp(1.75rem, 5.2vw, 4.4rem)', letterSpacing: 'clamp(0.04em, 0.4vw, 0.09em)' }}
        >
          {/* Linea 1. Cada palabra es un bloque propio: el salto queda
              permitido ENTRE palabras y prohibido adentro de cada una.

              Antes la linea entera era `whitespace-nowrap`, y encima las
              palabras iban separadas por un espacio duro. Medida en un
              telefono de 375 px pedia 424 px contra 327 disponibles, asi
              que "CREAMOS MUNDOS" se recortaba por los dos lados y quedaba
              en "REAMOS MUNDO". Ahora, cuando no entra, "MUNDOS" baja al
              renglon siguiente; en pantallas anchas sigue entrando en una
              sola linea y no cambia nada.

              El maximo de la fuente bajo de 4.6rem a 4.4rem por esto
              mismo: medida en 1400 px, "CREAMOS" pedia 529 y "MUNDOS" 481,
              mas 22 de separacion — 1032 contra los 1024 del contenedor. Se
              pasaba por ocho pixeles desde siempre; con `nowrap` desbordaba
              en silencio y no se veia, y al permitir el salto empezo a
              bajar de renglon tambien en escritorio. */}
          <div className="flex flex-wrap justify-center gap-x-[0.3em]">
            {titleLine1.split(' ').map((palabra, p) => (
              <span key={`p-${p}`} className="inline-block whitespace-nowrap">
                {palabra.split('').map((letter, i) => (
                  <span
                    key={`a-${p}-${i}`}
                    className="letter inline-block"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </div>
          {/* Linea 2. Mismo reparto por palabras que la linea 1: el salto
              queda permitido entre palabras y prohibido adentro de cada una.
              Hizo falta al pasar de "DIGITALES", que era una sola palabra, a
              "PAGINAS WEB", que son dos y no entran de corrido en un telefono
              angosto. En pantallas chicas ademas renuncia al 22 % extra de
              tamaño, por la misma razon de siempre. */}
          <div className="flex flex-wrap justify-center gap-x-[0.3em] text-[1em] sm:text-[1.22em]">
            {titleLine2.split(' ').map((palabra, p) => (
              <span key={`q-${p}`} className="inline-block whitespace-nowrap">
                {palabra.split('').map((letter, i) => (
                  <span
                    key={`b-${p}-${i}`}
                    className="letter inline-block"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </h1>

        {/* Subtitle — typewriter, under the title */}
        <div ref={subtitleRef} className="opacity-0">
          <p
            className="text-lg md:text-2xl text-space-text font-light min-h-[1.8rem] tracking-wide"
            style={{
              // El subtitulo cae justo sobre el nucleo brillante de la galaxia.
              // Las sombras oscuras van primero y apiladas: son las que separan
              // el texto del fondo. El halo violeta solo lo integra al ambiente.
              textShadow: [
                '0 0 12px rgba(3,3,10,0.95)',
                '0 0 26px rgba(3,3,10,0.9)',
                '0 2px 10px rgba(0,0,0,0.85)',
                '0 0 42px rgba(108,99,255,0.5)',
              ].join(', '),
            }}
          >
            {subtitleText}
            <span className="animate-blink text-space-accent">_</span>
          </p>
        </div>
      </div>

      {/* ── GALAXY occupies the visual center — no content here ───────────── */}
      <div className="flex-1" />

      {/* ── BOTTOM: CTA button above scroll indicator ─────────────────────── */}
      <div className="relative z-10 flex flex-col items-center gap-10 pb-10">
        <Magnetic strength={0.32} radius={90}>
          <a
            ref={ctaRef}
            href="/code/servicios/"
            className="opacity-0 translate-y-4 group flex items-center gap-3 px-8 py-4 border border-space-accent text-space-text hover:bg-space-accent/10 hover:shadow-glow transition-all duration-300 rounded-full"
          >
            <span className="text-sm tracking-wider">EXPLORAR SERVICIOS</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
        </Magnetic>

        {/* Scroll indicator */}
        <div ref={scrollIndicatorRef} className="opacity-0 flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.2em] text-space-text-muted uppercase">
            Scroll para explorar
          </span>
          <div className="w-px h-10 bg-space-text-muted animate-pulse-line" />
        </div>
      </div>

    </section>
  );
}
