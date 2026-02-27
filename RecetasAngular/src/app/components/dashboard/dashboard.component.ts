import { Component, OnInit } from '@angular/core';
import { RecetasService } from '../../services/recetas.service';
import { IngredientesService } from '../../services/ingredientes.service';
import { Receta, Ingrediente } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  recetas: Receta[] = [];
  ingredientes: Ingrediente[] = [];
  loading = true;

  get totalRecetas(): number { return this.recetas.length; }
  get totalIngredientes(): number { return this.ingredientes.length; }
  get recetasFaciles(): number { return this.recetas.filter(r => r.dificultad === 'Fácil').length; }
  get tiempoPromedio(): number {
    if (!this.recetas.length) return 0;
    return Math.round(this.recetas.reduce((s, r) => s + r.tiempoPreparacion, 0) / this.recetas.length);
  }
  get recientesRecetas(): Receta[] { return this.recetas.slice(0, 5); }

  constructor(
    private recetasService: RecetasService,
    private ingredientesService: IngredientesService
  ) {}

  ngOnInit(): void {
    this.recetasService.getAll().subscribe(r => {
      this.recetas = r;
      this.checkLoading();
    });
    this.ingredientesService.getAll().subscribe(i => {
      this.ingredientes = i;
      this.checkLoading();
    });
  }

  private checkLoading(): void {
    if (this.recetas.length >= 0 && this.ingredientes.length >= 0) {
      this.loading = false;
    }
  }

  getDificultadClass(d: string): string {
    return { 'Fácil': 'success', 'Media': 'warning', 'Difícil': 'danger' }[d] || 'secondary';
  }
}