import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold" routerLink="/dashboard">
          <i class="bi bi-journal-richtext me-2"></i>Aplicaciones Web - Parcial 2 - Recetas
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav ms-auto gap-1">
            <li class="nav-item">
              <a class="nav-link px-3 rounded" routerLink="/dashboard" routerLinkActive="active">
                <i class="bi bi-speedometer2 me-1"></i>Dashboard
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-3 rounded" routerLink="/recetas" routerLinkActive="active">
                <i class="bi bi-book me-1"></i>Recetas
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-3 rounded" routerLink="/ingredientes" routerLinkActive="active">
                <i class="bi bi-basket me-1"></i>Ingredientes
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <main class="bg-light min-vh-100">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent { }