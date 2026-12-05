import { Search, MessageSquare, Store, BadgeCheck } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import RevealText from '@/components/code/effects/RevealText';
import HolographicCard from '@/components/code/effects/HolographicCard';

/**
 * Casi nadie se levanta queriendo "una pagina web": se levanta con un problema
 * concreto del negocio. Esta seccion nombra esos cuatro problemas con las
 * palabras del cliente y recien despues explica que hace un sitio al respecto.
 *
 * Las respuestas hablan de como queda hecho el sitio, nunca de lo que va a
 * pasar despues. "Podes aparecer en esa busqueda" se puede sostener;
 * "vas a aparecer primero en Google" es una promesa que no controlamos y que
 * el cliente reclama con razon cuando no se cumple.
 */
const motivos = [
  {
    icon: Search,
    problema: 'Me buscan y no me encuentran',
    respuesta:
      'Cuando alguien busca tu rubro en Gualeguay, termina en el negocio que sí está. Un sitio propio es lo que te permite aparecer en esa búsqueda, con tu dirección, tus horarios y lo que ofrecés.',
  },
  {
    icon: MessageSquare,
    problema: 'Contesto lo mismo veinte veces por día',
    respuesta:
      'Precios, horarios, si hacés envíos, si tomás tarjeta. Escrito una sola vez en el sitio, el cliente lo lee solo y te escribe recién cuando ya decidió.',
  },
  {
    icon: Store,
    problema: 'Le vendo solo al que pasa por la puerta',
    respuesta:
      'Una tienda online toma pedidos de noche, los domingos y desde otra provincia. El local deja de ser el límite de hasta dónde llegás.',
  },
  {
    icon: BadgeCheck,
    problema: 'La competencia se ve más seria que yo',
    respuesta:
      'Un dominio propio, un diseño hecho para tu negocio y fotos de tus trabajos cambian la primera impresión, que es la que se forma antes de que hables con nadie.',
  },
];

export default function ParaQue() {
  const { ref: sectionRef, isInView } = useInView({ threshold: 0.12 });

  return (
    <section
      id="para-que"
      ref={sectionRef}
      className="relative py-32 px-6"
    >
      {/* Atmosfera: los mismos anillos y escuadras que el resto del ala. */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{ width: 520, height: 520, bottom: '-180px', left: '-160px', border: '1px solid rgba(108,99,255,0.10)' }}
        />
        <div
          className="absolute rounded-full"
          style={{ width: 320, height: 320, bottom: '-90px', left: '-70px', border: '1px solid rgba(108,99,255,0.07)' }}
        />
        <div className="absolute top-8 left-8 w-8 h-8" style={{ borderLeft: '2px solid rgba(108,99,255,0.28)', borderTop: '2px solid rgba(108,99,255,0.28)' }} />
        <div className="absolute top-8 right-8 w-8 h-8" style={{ borderRight: '2px solid rgba(108,99,255,0.28)', borderTop: '2px solid rgba(108,99,255,0.28)' }} />
        <div className="absolute bottom-8 left-8 w-8 h-8" style={{ borderLeft: '2px solid rgba(108,99,255,0.28)', borderBottom: '2px solid rgba(108,99,255,0.28)' }} />
        <div className="absolute bottom-8 right-8 w-8 h-8" style={{ borderRight: '2px solid rgba(108,99,255,0.28)', borderBottom: '2px solid rgba(108,99,255,0.28)' }} />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2
            className="text-4xl md:text-6xl font-bold font-display tracking-wider text-space-text mb-6"
            style={{ filter: 'drop-shadow(0 0 32px rgba(108,99,255,0.45))' }}
          >
            <RevealText text="¿PARA QUÉ?" />
          </h2>
          <p
            className={`text-lg text-space-text-secondary max-w-2xl mx-auto transition-all duration-1000 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Casi nadie llega buscando una página web. Llega con alguno de estos cuatro problemas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {motivos.map((motivo, i) => (
            <div
              key={motivo.problema}
              className={`transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <HolographicCard className="h-full">
                <div className="relative glass rounded-2xl p-8 md:p-10 h-full flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-space-accent/10 border border-space-accent/20 flex items-center justify-center mb-6">
                    <motivo.icon className="w-7 h-7 text-space-accent" />
                  </div>

                  <h3 className="text-2xl font-bold text-space-text mb-4 leading-snug">
                    «{motivo.problema}»
                  </h3>

                  <p className="text-space-text-secondary leading-relaxed">
                    {motivo.respuesta}
                  </p>
                </div>
              </HolographicCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
