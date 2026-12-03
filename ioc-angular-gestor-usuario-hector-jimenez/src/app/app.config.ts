import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Configuració nativa d'Angular 22 (zoneless) per a gestió d'errors globals
    provideBrowserGlobalErrorListeners(),
    // Client HTTP per comunicar-se amb l'API REST (json-server)
    provideHttpClient(),
    // [EAC4 - Exercici 4] Router standalone amb estratègia de Preloading:
    // carrega en segon pla els chunks lazy després de la càrrega inicial
    provideRouter(routes, withPreloading(PreloadAllModules))
  ]
};