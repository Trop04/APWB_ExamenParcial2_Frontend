import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IngredientesService } from '../../services/ingredientes.service';
import { Ingrediente } from '../../models/models';

@Component({
  selector: 'app-ingredientes',
  templateUrl: './ingredientes.component.html',
  styleUrls: ['./ingredientes.component.scss']
})
export class IngredientesComponent implements OnInit {
  ingredientes: Ingrediente[] = [];
  filteredIngredientes: Ingrediente[] = [];
  searchTerm = '';
  loading = false;
  saving = false;
  errorMsg = '';
  successMsg = '';

  showModal = false;
  isEdit = false;
  editingId?: number;
  unidades: string[] = [];

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private ingredientesService: IngredientesService
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadIngredientes();
    this.ingredientesService.getUnidades().subscribe(u => this.unidades = u);
  }

  buildForm(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(200)]],
      cantidad: [0, [Validators.required, Validators.min(0)]],
      unidad: ['', Validators.required],
      calorias: [0, [Validators.required, Validators.min(0)]]
    });
  }

  loadIngredientes(): void {
    this.loading = true;
    this.ingredientesService.getAll().subscribe({
      next: (data) => {
        this.ingredientes = data;
        this.applySearch();
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Error al cargar los ingredientes.';
        this.loading = false;
      }
    });
  }

  applySearch(): void {
    this.filteredIngredientes = this.ingredientes.filter(i =>
      !this.searchTerm || i.nombre.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openCreateModal(): void {
    this.isEdit = false;
    this.editingId = undefined;
    this.form.reset({ nombre: '', cantidad: 0, unidad: '', calorias: 0 });
    this.errorMsg = '';
    this.showModal = true;
  }

  openEditModal(ing: Ingrediente): void {
    this.isEdit = true;
    this.editingId = ing.ingredienteId;
    this.form.patchValue({
      nombre: ing.nombre,
      cantidad: ing.cantidad,
      unidad: ing.unidad,
      calorias: ing.calorias
    });
    this.errorMsg = '';
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const action = this.isEdit
      ? this.ingredientesService.update(this.editingId!, this.form.value)
      : this.ingredientesService.create(this.form.value);

    action.subscribe({
      next: () => {
        this.successMsg = `Ingrediente ${this.isEdit ? 'actualizado' : 'creado'} correctamente.`;
        this.showModal = false;
        this.saving = false;
        this.loadIngredientes();
        setTimeout(() => this.successMsg = '', 3000);
      },
      error: () => {
        this.errorMsg = 'Error al guardar el ingrediente.';
        this.saving = false;
      }
    });
  }

  deleteIngrediente(ing: Ingrediente): void {
    if (confirm(`¿Eliminar el ingrediente "${ing.nombre}"?`)) {
      this.ingredientesService.delete(ing.ingredienteId).subscribe({
        next: () => {
          this.successMsg = `Ingrediente "${ing.nombre}" eliminado.`;
          this.loadIngredientes();
          setTimeout(() => this.successMsg = '', 3000);
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'No se puede eliminar el ingrediente (puede estar en uso).';
        }
      });
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field?.invalid && field?.touched);
  }
}