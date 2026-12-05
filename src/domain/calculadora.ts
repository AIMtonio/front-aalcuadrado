/**
 * Cuentas de la calculadora de insumos (página privada `/calculadora/`): cuánto material
 * (cera o glicerina) y cuánta esencia lleva una pieza según los gramos de agua que le
 * caben al molde. Puro (sin APIs del navegador) para poder usarlo desde Node.
 */

export interface Receta {
  /** Material que llena el molde: "cera" o "glicerina". */
  material: string;
  /** Gramos de material por cada gramo de agua que le cabe al molde. */
  factor: number;
  /** Porcentaje de esencia sobre el material bruto. */
  porcentajeEsencia: number;
}

export const RECETAS = {
  /** La cera pesa menos que el agua: al molde le cabe el 90 % de su peso en agua. */
  velas: { material: 'cera', factor: 0.9, porcentajeEsencia: 9 },
  /** La glicerina pesa un poco más que el agua: 105 %. */
  jabones: { material: 'glicerina', factor: 1.05, porcentajeEsencia: 2 },
} as const satisfies Record<string, Receta>;

export type NombreReceta = keyof typeof RECETAS;

export interface Insumos {
  /** Material que llena el molde, esencia incluida. */
  bruto: number;
  esencia: number;
  /** Material que hay que pesar: el bruto menos la esencia. */
  neto: number;
}

export function calcularInsumos(gramosAgua: number, { factor, porcentajeEsencia }: Receta): Insumos {
  const bruto = gramosAgua * factor;
  const esencia = (bruto * porcentajeEsencia) / 100;
  return { bruto, esencia, neto: bruto - esencia };
}
