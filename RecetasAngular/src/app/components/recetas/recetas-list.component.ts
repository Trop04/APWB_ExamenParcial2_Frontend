import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RecetasService } from '../../services/recetas.service';
import { Receta } from '../../models/models';

@Component({
  selector: 'app-recetas-list',
  templateUrl: './recetas-list.component.html',
  styleUrls: ['./recetas-list.component.scss']
})
export class RecetasListComponent implements OnInit {
  recetas: Receta[] = [];
  filteredRecetas: Receta[] = [];
  searchTerm = '';
  filterDificultad = '';
  loading = false;
  errorMsg = '';
  successMsg = '';

  dificultades = ['Fácil', 'Media', 'Difícil'];
  dificultadColors: Record<string, string> = {
    'Fácil': 'success',
    'Media': 'warning',
    'Difícil': 'danger'
  };

  constructor(private recetasService: RecetasService, private router: Router) {}

  ngOnInit(): void {
    this.loadRecetas();
  }

  loadRecetas(): void {
    this.loading = true;
    this.recetasService.getAll().subscribe({
      next: (data) => {
        this.recetas = data;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Error al cargar las recetas. Verifica la conexión con el servidor.';
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.filteredRecetas = this.recetas.filter(r => {
      const matchSearch = !this.searchTerm ||
        r.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (r.descripcion?.toLowerCase().includes(this.searchTerm.toLowerCase()) ?? false);
      const matchDificultad = !this.filterDificultad || r.dificultad === this.filterDificultad;
      return matchSearch && matchDificultad;
    });
  }

  getTotalCalorias(receta: Receta): number {
    return receta.ingredientes.reduce((sum, ing) => sum + ing.calorias, 0);
  }

  editReceta(id: number): void {
    this.router.navigate(['/recetas/editar', id]);
  }

  deleteReceta(receta: Receta): void {
    if (confirm(`¿Estás seguro de eliminar la receta "${receta.nombre}"?`)) {
      this.recetasService.delete(receta.recetaId).subscribe({
        next: () => {
          this.successMsg = `Receta "${receta.nombre}" eliminada correctamente.`;
          this.loadRecetas();
          setTimeout(() => this.successMsg = '', 3000);
        },
        error: () => {
          this.errorMsg = 'Error al eliminar la receta.';
        }
      });
    }
  }
}