/**
 * Resenas de Google, copiadas del perfil de WB Service.
 *
 * Estaban escritas a mano dentro del componente, cada una con sus cinco
 * estrellas en SVG repetidas: 321 lineas para nueve resenas. Aca son datos,
 * y el componente las dibuja en un bucle.
 *
 * Para engancharlas en vivo con Google hace falta la Places API: una clave
 * de Google Cloud con facturacion activada, guardada como variable de
 * entorno en Cloudflare (nunca en el codigo, que es publico). Google
 * devuelve como maximo CINCO resenas y elige cuales. Mientras tanto estas
 * nueve son reales y salen del mismo perfil.
 *
 * El enlace para dejar una resena: https://g.page/r/CdcIORDATUmrEAE/review
 */

export type Resena = {
  nombre: string;
  iniciales: string;
  meta: string;
  estrellas: number;
  texto: string;
};

export const RESENAS: Resena[] = [
  { nombre: 'Juan Andres Benitez', iniciales: 'JB', meta: 'Hace 2 semanas · 1 opinión', estrellas: 5,
    texto: 'Un servicio técnico excepcional, llevé un mando de dron FPV (joystick) que todos me recomendaban descartar por los daños internos que tenía, sin embargo, William no solo me lo arregló con gran rapidez y eficiencia, sino también que quiero destacar la prolijidad y el pragmatismo de su trabajo para encontrarme una solución funcional en tan poco tiempo, súper recomendable!' },
  { nombre: 'Yamila Andersen', iniciales: 'YA', meta: 'Hace 11 semanas · 7 opiniones · 1 foto', estrellas: 5,
    texto: 'Impecable servicio 👏🏻 las ventas por su página web realizada por él un éxito 🙌🏻 la verdad nada malo por decir. Buen técnico, buena persona, precio que corresponde. Gracias' },
  { nombre: 'martin buiatti', iniciales: 'MB', meta: 'Hace 2 semanas · 1 opinión', estrellas: 5,
    texto: 'Excelente atención... muy rápido y confiable... a buen precio los servicios... recomiendo' },
  { nombre: 'fede villarruel', iniciales: 'FV', meta: 'Hace 6 días · 1 opinión', estrellas: 5,
    texto: 'Excelente atención, eficacia y rapidez en la reparación y entrega del producto. Resultados de las reparaciones 10/10 puntos.' },
  { nombre: 'Martín González', iniciales: 'MG', meta: 'Hace 5 semanas · 1 opinión', estrellas: 5,
    texto: '100% recomendable, muy profesional y responsable. Lo recomiendo, gracias.' },
  { nombre: 'Andrea Sanchez', iniciales: 'AS', meta: 'Hace 5 semanas · 1 opinión', estrellas: 5,
    texto: 'Un genio el trabajo que realiza... pasando presupuesto y haciendo los arreglos en tiempo y forma. ¡Muy recomendable!' },
  { nombre: 'nicolas balmaceda', iniciales: 'NB', meta: 'Hace 2 semanas · 1 opinión', estrellas: 5,
    texto: 'Excelente servicio, llevé mis mandos de Xbox y quedaron funcionando perfectamente. Muy atento, responsable y rápido en la entrega, además de la atención personalizada. Lo recomiendo totalmente.' },
  { nombre: 'Talia Aquino', iniciales: 'TA', meta: 'Hace 5 semanas · 3 opiniones · 1 foto', estrellas: 5,
    texto: 'Es una persona muy responsable con sus trabajos, y sobre todo uno de los mejores técnicos en Gualeguay.' },
  { nombre: 'Geli Ibarra', iniciales: 'GI', meta: 'Hace 2 semanas · 2 opiniones', estrellas: 5,
    texto: 'Excelente servicio. La compu quedó impecable como nueva.' },
  { nombre: 'Beatriz Lencina', iniciales: 'BL', meta: 'Hace 5 semanas · 1 opinión · 3 fotos', estrellas: 5,
    texto: 'Excelente técnico, muy responsable en sus trabajos. Lo recomiendo.' },
  { nombre: 'Henrry Mendoza', iniciales: 'HM', meta: 'Local Guide · 10 opiniones', estrellas: 5,
    texto: '¡Excelente atención! 100% recomendados. Personal profesional en el área de consolas e informática.' },
  { nombre: 'Santiago Agustín Figari', iniciales: 'SF', meta: 'Hace 5 semanas · 2 opiniones', estrellas: 5,
    texto: 'Tremenda esta, muy buena, muy buen servicio técnico. Profesionales de lujo.' },
];

/** Promedio y total, calculados: si se agrega una resena no hay que tocarlos. */
export const PUNTAJE = (RESENAS.reduce((a, r) => a + r.estrellas, 0) / RESENAS.length).toFixed(1);
export const TOTAL = RESENAS.length;
