/**
 * Precios de los kits de analogicos.
 *
 * Viven aca y en ningun otro lado: la seccion de drift y los datos que lee
 * Google salen los dos de este archivo. Cuando cambie el precio se toca el
 * numero de aca y listo, sin buscarlo por media pagina.
 *
 * `valor` va en pesos y sin puntos; el formateo lo hace `comoTexto`.
 */

export type Kit = {
  id: string;
  nombre: string;
  valor: number;
  resumen: string;
  destacado?: boolean;
};

export const KITS: Kit[] = [
  {
    id: 'hall',
    nombre: 'Hall',
    valor: 55000,
    resumen: 'El salto grande: se termina el desgaste por roce y el stick vuelve siempre al mismo centro.',
  },
  {
    id: 'tmr',
    nombre: 'K-Silver TMR',
    valor: 70000,
    resumen: 'Lectura más fina todavía: menos zona muerta y mejor control en el micromovimiento.',
    destacado: true,
  },
];

/** Lo que entra en el precio. Vale para los dos kits. */
export const INCLUYE = 'Incluye los módulos, la colocación, la calibración, la prueba y la garantía del trabajo.';

/**
 * Para que joysticks se hace. Ojo: los analogicos Hall y TMR vienen en el
 * formato de modulo que usan PS4, PS5 y los Xbox One y Series. La PS3 y el
 * Xbox 360 llevan otro analogico y NO entran en este servicio.
 */
export const COMPATIBLES = 'Para DualSense de PS5, DualShock 4 de PS4 y joysticks de Xbox Series X|S y Xbox One.';

/** 70000 -> "$70.000". Formato de Argentina, sin decimales. */
export function comoTexto(valor: number): string {
  return '$' + valor.toLocaleString('es-AR', { maximumFractionDigits: 0 });
}

export const kitPorId = (id: string) => KITS.find(k => k.id === id);
