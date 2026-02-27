import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { RecetasListComponent } from './components/recetas/recetas-list.component';
import { RecetaFormComponent } from './components/recetas/recetas-form.component';
import { IngredientesComponent } from './components/ingredientes/ingredientes.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'recetas', component: RecetasListComponent },
  { path: 'recetas/nueva', component: RecetaFormComponent },
  { path: 'recetas/editar/:id', component: RecetaFormComponent },
  { path: 'ingredientes', component: IngredientesComponent },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  declarations: [
    AppComponent,
    RecetasListComponent,
    RecetaFormComponent,
    IngredientesComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }