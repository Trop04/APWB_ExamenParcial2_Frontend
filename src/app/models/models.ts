export interface Ingrediente {
  ingredienteId: number;
  nombre: string;
  cantidad: number;
  unidad: string;
  calorias: number;
  totalRecetas?: number;
}

export interface IngredienteCreate {
  nombre: string;
  cantidad: number;
  unidad: string;
  calorias: number;
}

export interface RecetaIngrediente {
  recetaIngredienteId: number;
  ingredienteId: number;
  nombreIngrediente: string;
  cantidadEnReceta: number;
  unidad: string;
  notasAdicionales?: string;
  calorias: number;
}

export interface RecetaIngredienteCreate {
  ingredienteId: number;
  cantidadEnReceta: number;
  notasAdicionales?: string;
}

export interface Receta {
  recetaId: number;
  nombre: string;
  descripcion?: string;
  tiempoPreparacion: number;
  dificultad: string;
  ingredientes: RecetaIngrediente[];
}

export interface RecetaCreate {
  nombre: string;
  descripcion?: string;
  tiempoPreparacion: number;
  dificultad: string;
  ingredientes: RecetaIngredienteCreate[];
}