import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RecetasService } from '../../services/recetas.service';
import { IngredientesService } from '../../services/ingredientes.service';
import { Ingrediente, RecetaIngredienteCreate } from '../../models/models';

@Component({
  selector: 'app-receta-form',
  templateUrl: './recetas-form.component.html',
  styleUrls: ['./recetas-form.component.scss']
})
export class RecetaFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  recetaId?: number;
  loading = false;
  saving = false;
  errorMsg = '';
  dificultades: string[] = [];
  ingredientesDisponibles: Ingrediente[] = [];

  constructor(
    private fb: FormBuilder,
    private recetasService: RecetasService,
    private ingredientesService: IngredientesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadDependencies();

    this.recetaId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.recetaId) {
      this.isEdit = true;
      this.loadReceta(this.recetaId);
    }
  }

  buildForm(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(200)]],
      descripcion: ['', Validators.maxLength(1000)],
      tiempoPreparacion: [0, [Validators.required, Validators.min(1)]],
      dificultad: ['', Validators.required],
      ingredientes: this.fb.array([])
    });
  }

  get ingredientesArray(): FormArray {
    return this.form.get('ingredientes') as FormArray;
  }

  loadDependencies(): void {
    this.recetasService.getDificultades().subscribe(d => this.dificultades = d);
    this.ingredientesService.getAll().subscribe(i => this.ingredientesDisponibles = i);
  }

  loadReceta(id: number): void {
    this.loading = true;
    this.recetasService.getById(id).subscribe({
      next: (receta) => {
        this.form.patchValue({
          nombre: receta.nombre,
          descripcion: receta.descripcion,
          tiempoPreparacion: receta.tiempoPreparacion,
          dificultad: receta.dificultad
        });

        receta.ingredientes.forEach(ing => {
          this.ingredientesArray.push(this.fb.group({
            ingredienteId: [ing.ingredienteId, Validators.required],
            cantidadEnReceta: [ing.cantidadEnReceta, [Validators.required, Validators.min(0.01)]],
            notasAdicionales: [ing.notasAdicionales || '']
          }));
        });

        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Error al cargar la receta.';
        this.loading = false;
      }
    });
  }

  addIngrediente(): void {
    this.ingredientesArray.push(this.fb.group({
      ingredienteId: ['', Validators.required],
      cantidadEnReceta: [1, [Validators.required, Validators.min(0.01)]],
      notasAdicionales: ['']
    }));
  }

  removeIngrediente(index: number): void {
    this.ingredientesArray.removeAt(index);
  }

  getIngredienteUnidad(ingredienteId: number): string {
    return this.ingredientesDisponibles.find(i => i.ingredienteId === +ingredienteId)?.unidad || '';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const payload = this.form.value;

    const action = this.isEdit
      ? this.recetasService.update(this.recetaId!, payload)
      : this.recetasService.create(payload);

    action.subscribe({
      next: () => {
        this.router.navigate(['/recetas'], {
          queryParams: { success: this.isEdit ? 'updated' : 'created' }
        });
      },
      error: () => {
        this.errorMsg = 'Error al guardar la receta. Verifica los datos.';
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/recetas']);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field?.invalid && field?.touched);
  }
}