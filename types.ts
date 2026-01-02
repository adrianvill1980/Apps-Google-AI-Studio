
export type Capacity = '1' | '4' | '10' | '20';

export interface CardData {
  id: number;
  fecha: string;
  cliente: string;
  telefono: string;
  producto: string;
  codigo: string;
  color: string;
  capacidad: Capacity;
  formula: string[]; // 4 lines
  partida: string;
  vendedor: string;
}

export const EMPTY_CARD = (id: number): CardData => ({
  id,
  fecha: new Date().toLocaleDateString('es-AR'),
  cliente: '',
  telefono: '',
  producto: '',
  codigo: '',
  color: '',
  capacidad: '1',
  formula: ['', '', '', ''],
  partida: '',
  vendedor: ''
});
