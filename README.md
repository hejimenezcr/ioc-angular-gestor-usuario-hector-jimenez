# 

<h1 align="center">Gestor d'Usuaris (Angular SPA)</h1>

<p align="justify">
  <b>Aquest repositori conté un sistema de gestió d'usuaris dissenyat per administrar el registre, la visualització i el control de rols de manera eficient. L'aplicació permet la consulta, cerca i gestió d'usuaris amb filtres combinats per rol i cerca reactiva per nom o correu electrònic, comptador dinàmic de resultats i un panell lateral de vista ràpida.
  <br /><br />
  La comunicació amb el servidor es realitza contra una API REST local (<code>json-server</code>) mitjançant <code>HttpClient</code>, normalitzant les dades externes a través d'un adaptador propi i gestionant reactivament (amb Signals i RxJS <code>switchMap</code>) els estats de càrrega, èxit i error amb opció de reintentar. A més, incorpora formularis reactius avançats per donar d'alta nous usuaris (peticions <code>POST</code>) amb validacions síncrones i asíncrones, persistència d'historial a <code>localStorage</code>, navegació SPA multinivell amb <code>queryParams</code> i rutes parametritzades (<code>/usuaris/:id</code>), autenticació simulada amb guard funcional (<code>authGuard</code>), càrrega diferida (<code>Lazy Loading</code> + <code>PreloadAllModules</code>) i optimització amb <code>OnPush</code>, <code>@angular/cdk/scrolling</code> i <code>@defer</code>.</b>
</p>

------------------------------------------------------

## 📑 Índex de Continguts

- [1. Sobre el Projecte i Evolució per Branques](#1-sobre-el-projecte-i-evolució-per-branques)
- [2. Credencials de Prova i Mapa de Rutes](#2-credencials-de-prova-i-mapa-de-rutes)
- [3. Requisits del Sistema](#3-requisits-del-sistema)
- [4. Scripts Disponibles](#4-scripts-disponibles)
- [5. Guia d'Instal·lació i Desenvolupament](#5-guia-dinstallació-i-desenvolupament)
  - [5.1. Branch ra1-setup](#51-branch-ra1-setup)
  - [5.2. Branch ra2-components](#52-branch-ra2-components)
  - [5.3. Branch ra3-serveis](#53-branch-ra3-serveis)
  - [5.4. Branch ra4-navegacio](#54-branch-ra4-navegacio)
- [6. Estructura del Projecte](#6-estructura-del-projecte)
- [7. Tecnologies Utilitzades](#7-tecnologies-utilitzades)
- [8. Autor i Llicència](#8-autor-i-llicència)

------------------------------------------------------

## 1. Sobre el Projecte i Evolució per Branques

* **`ra1-setup`:** Configuració inicial del projecte standalone amb Angular 22, estructura base de directoris (`components`, `services`, `models`, `pages`), configuració de Git/GitHub i creació de la plantilla arrel inicial.

* **`ra2-components`:** Desenvolupament de l'arquitectura modular basada en components reutilitzables (`EtiquetaRolComponent`, `TargetaUsuariComponent`, `BarraFiltresUsuariComponent`, `LlistaUsuarisComponent` i `DetallUsuariComponent`), comunicació pare-fill mitjançant `@Input` / `@Output`, filtres combinats i gestió d'estats amb Signals.

* **`ra3-serveis`:** Integració amb API REST simulada (`json-server`) mitjançant `HttpClient`, separació del model extern i intern amb adaptador (`usuari.adaptador.ts`), flux reactiu de cerques amb RxJS `switchMap`, reintents automàtics (`retry`), formulari reactiu d'alta (`POST`) amb validadors síncrons i asíncrons (`emailDisponible`), i historial persistent a `localStorage`.

* **`ra4-navegacio`:** Transformació en SPA multinivell amb `Router`, barra de navegació activa (`RouterLinkActive`), fil d'Ariadna dinàmic (`BreadcrumbsComponent`), ruta comodí (`**`), sincronització de filtres i pestanyes a la URL (`queryParams`), detall parametritzat (`/usuaris/:id`), autenticació simulada (`AuthService`) amb guard funcional (`authGuard` + `returnUrl`), càrrega diferida (`loadChildren` / `loadComponent`) amb `PreloadAllModules`, i optimització de rendiment (`OnPush`, virtualització amb `@angular/cdk/scrolling` i càrrega diferida de vistes secundàries amb `@defer (on viewport)`).

------------------------------------------------------

## 2. Credencials de Prova i Mapa de Rutes

### Credencials simulades (Accés a `/admin`)
* **Correu electrònic:** `admin@ioc.cat`
* **Contrasenya:** `ioc2026`

### Mapa de rutes de l'aplicació

| Ruta (URL) | Component / Secció | Accés | Estratègia de càrrega | Descripció |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Redirecció a `/usuaris` | Pública | — | Ruta arrel per defecte (`pathMatch: 'full'`). |
| `/usuaris` | `CatalegUsuarisComponent` | Pública | Lazy (`loadComponent`) | Catàleg principal amb filtres sincronitzats (`?q=&rol=`), llistat CDK virtualitzat i bloc `@defer`. |
| `/usuaris/:id` | `DetallUsuariPageComponent` | Pública | Lazy (`loadComponent`) | Fitxa parametritzada d'usuari amb pestanyes (`?tab=perfil\|rols\|activitat`) i retorn programàtic. |
| `/login` | `LoginComponent` | Pública | Lazy (`loadComponent`) | Formulari d'autenticació simulada amb gestió d'errors i retorn automàtic a `returnUrl`. |
| `/admin` | `ADMIN_ROUTES` (`admin.routes.ts`) | **Protegida** (`authGuard`) | Lazy (`loadChildren`) + `PreloadAllModules` | Secció privada protegida pel guard funcional `CanActivateFn`. |
| `/admin/gestio` | `AdminGestioComponent` | **Protegida** (`authGuard`) | Lazy (`loadComponent`) | Panell resum d'administració i tancament de sessió. |
| `/admin/nou` | `AdminNouUsuariComponent` | **Protegida** (`authGuard`) | Lazy (`loadComponent`) | Formulari reactiu d'alta de nous usuaris. |
| `**` | Redirecció a `/usuaris` | Pública | — | Ruta comodí per capturar qualsevol URL inexistent. |

------------------------------------------------------

## 3. Requisits del Sistema

| Eina | Versió recomanada | Comanda de verificació | Descripció |
| :--- | :---: | :---: | :--- |
| **Node.js** | `24.15.0+` (LTS) | `node --version` | Entorn d'execució JavaScript |
| **npm** | `10.x+` | `npm --version` | Gestor de paquets |
| **Angular CLI** | `22.x` | `ng version` | Eina de línia d'ordres d'Angular |
| **Git** | `2.x+` | `git --version` | Control de versions |
| **VS Code** | `1.95+` | `code --version` | Editor de codi recomanat |

**Extensions VS Code recomanades:** Angular Language Service, ESLint, Prettier, GitLens i Path Intellisense.

------------------------------------------------------

## 4. Scripts Disponibles

| Comanda | Descripció |
| :--- | :--- |
| `npm install` | Instal·la totes les dependències del projecte (incloent `@angular/cdk` i `json-server`). |
| `npm run api` | Inicia el servidor REST simulat (`json-server`) al port `4301` vigilant `tools/api/usuaris.json`. |
| `npm start` / `ng serve --open` | Executa el servidor de desenvolupament d'Angular a `http://localhost:4200`. |
| `npm run build` / `ng build` | Compila l'aplicació optimitzada per a producció dins la carpeta `dist/`. |
| `npm test` / `ng test` | Executa la suite de proves unitàries amb Vitest. |

------------------------------------------------------

## 5. Guia d'Instal·lació i Desenvolupament

### Clonació i posada en marxa ràpida
```bash
git clone [https://github.com/hejimenezcr/ioc-angular-gestor-usuario-hector-jimenez.git](https://github.com/hejimenezcr/ioc-angular-gestor-usuario-hector-jimenez.git)
cd ioc-angular-gestor-usuario-hector-jimenez
npm install

# Terminal 1: Iniciar API REST simulada
npm run api

# Terminal 2: Iniciar aplicació Angular
ng serve --open
```

---

### 5.1. Branch ra1-setup

Creació del projecte standalone amb Angular CLI, inicialització de la xarxa de branques (`main`, `ra1-setup`, `ra2-components`, `ra3-serveis`, `ra4-navegacio`), creació de carpetes base amb `.gitkeep` i configuració inicial de la vista principal.

```bash
ng new ioc-angular-gestor-usuario-hector-jimenez --routing --style=scss --ssr=false --standalone=true --file-name-style-guide=2016 --skip-git=true --package-manager=npm
```

Creació de carpetes preparatòries i branques del repositori:
```bash
mkdir -p src/app/components src/app/services src/app/models src/app/pages
touch src/app/components/.gitkeep src/app/services/.gitkeep src/app/models/.gitkeep src/app/pages/.gitkeep

git branch ra1-setup
git branch ra2-components
git branch ra3-serveis
git branch ra4-navegacio
git switch ra1-setup
```

**`src/app/app.component.ts` (versió inicial RA1):**
```typescript
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  protected readonly title = signal('ioc-angular-gestor-usuario-hector-jimenez');
  public nomAplicacio = "Gestor d'Usuaris";
}
```

**`src/app/app.component.html` (versió inicial RA1):**
```html
<main class="app-shell">
  <section class="intro">
    <h1>{{ nomAplicacio }}</h1>
    <p>Aplicació creada per Hector Jimenez Cruz per al mòdul DA2_OA01.</p>
  </section>

  <section class="project-card">
    <h2>Dades del projecte</h2>
    <p>Estat: Projecte base llest</p>
    <p>Framework: Angular 22</p>
  </section>

  <aside class="note">
    <p>Nota: aquest projecte s'ampliarà durant el mòdul.</p>
  </aside>
</main>

<router-outlet />
```

---

### 5.2. Branch ra2-components

Implementació del model de dades (`Usuari`, `RolUsuari`), col·lecció de dades de prova (`USUARIS_MOCK`) i descomposició de la interfície en components standalone amb comunicació `@Input` / `@Output`.

```bash
ng generate interface models/usuari --type=model
ng generate component components/etiqueta-rol --add-type-to-class-name
ng generate component components/targeta-usuari --add-type-to-class-name
ng generate component components/barra-filtres-usuari --add-type-to-class-name
ng generate component components/llista-usuaris --add-type-to-class-name
ng generate component components/detall-usuari --add-type-to-class-name
```

**`src/app/mocks/dades-usuaris.mock.ts`:**
```typescript
import { Usuari } from '../models/usuari.model';

export const USUARIS_MOCK: Usuari[] = [
  { id: '1', nom: 'Héctor Jiménez', email: 'hector@example.com', rol: 'Administrador', dataAlta: '2026-01-15', puntuacio: 98, destacat: true, actiu: true, descripcio: 'Administrador principal del sistema de gestió.' },
  { id: '2', nom: 'Laura Gómez', email: 'laura.gomez@example.com', rol: 'Desenvolupador', dataAlta: '2026-02-01', puntuacio: 85, destacat: false, actiu: true, descripcio: 'Especialista en frontend amb Angular i TypeScript.' },
  { id: '3', nom: 'Marc Vila', email: 'marc.vila@example.com', rol: 'Dissenyador', dataAlta: '2026-02-10', puntuacio: 90, destacat: true, actiu: true, descripcio: 'Dissenyador d UI/UX centrat en accessibilitat web.' },
  { id: '4', nom: 'Anna Soler', email: 'anna.soler@example.com', rol: 'Gestor', dataAlta: '2026-03-05', puntuacio: 78, destacat: false, actiu: true, descripcio: 'Gestora de projectes de desenvolupament de software.' },
  { id: '5', nom: 'Jordi Serra', email: 'jordi.serra@example.com', rol: 'Analista', dataAlta: '2026-03-12', puntuacio: 92, destacat: true, actiu: true, descripcio: 'Analista de dades i requisits de seguretat.' }
];
```

**`src/app/components/etiqueta-rol/etiqueta-rol.component.ts`:**
```typescript
import { Component, Input } from '@angular/core';
import { RolUsuari } from '../../models/usuari.model';

@Component({
  selector: 'app-etiqueta-rol',
  standalone: true,
  imports: [],
  styleUrl: './etiqueta-rol.component.scss',
  templateUrl: './etiqueta-rol.component.html',
})
export class EtiquetaRolComponent {
  @Input({ required: true }) rol!: RolUsuari;
  @Input() destacat = false;
}
```

**`src/app/components/barra-filtres-usuari/barra-filtres-usuari.component.ts`:**
```typescript
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RolUsuari } from '../../models/usuari.model';

export interface FiltresUsuari {
  text: string;
  rol: RolUsuari;
}

@Component({
  selector: 'app-barra-filtres-usuari',
  standalone: true,
  imports: [FormsModule],
  styleUrl: './barra-filtres-usuari.component.scss',
  templateUrl: './barra-filtres-usuari.component.html',
})
export class BarraFiltresUsuariComponent {
  @Output() filtresCanviats = new EventEmitter<FiltresUsuari>();

  llistaRols: RolUsuari[] = ['Tots', 'Administrador', 'Desenvolupador', 'Dissenyador', 'Gestor', 'Analista'];

  filtres: FiltresUsuari = {
    text: '',
    rol: 'Tots'
  };

  aplicaFiltres(): void {
    this.filtresCanviats.emit({ ...this.filtres });
  }

  restableixFiltres(): void {
    this.filtres = { text: '', rol: 'Tots' };
    this.aplicaFiltres();
  }
}
```

**`src/app/components/detall-usuari/detall-usuari.component.ts`:**
```typescript
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Usuari } from '../../models/usuari.model';
import { EtiquetaRolComponent } from '../etiqueta-rol/etiqueta-rol.component';

@Component({
  selector: 'app-detall-usuari',
  standalone: true,
  imports: [DatePipe, EtiquetaRolComponent],
  styleUrl: './detall-usuari.component.scss',
  templateUrl: './detall-usuari.component.html'
})
export class DetallUsuariComponent {
  @Input() usuari?: Usuari;
  @Output() tancar = new EventEmitter<void>();

  onTancar(): void {
    this.tancar.emit();
  }
}
```

---

### 5.3. Branch ra3-serveis

Substitució de les dades estàtiques per una API REST real simulada amb `json-server`, incorporant adaptador de dades, servei reactiu amb RxJS `switchMap`, validació asíncrona i persistència d'historial.

**`tools/api/usuaris.json`:**
```json
{
  "usuaris": [
    { "id": "usr-001", "nom": "Hector Jimenez", "email": "hector@example.com", "rol": "Administrador", "dataAlta": "2026-01-15", "puntuacio": 98, "destacat": true, "actiu": true, "descripcio": "Administrador principal del sistema." },
    { "id": "usr-002", "nom": "Laura Gómez", "email": "laura.gomez@example.com", "rol": "Desenvolupador", "dataAlta": "2026-02-01", "puntuacio": 85, "destacat": false, "actiu": true, "descripcio": "Frontend Angular." },
    { "id": "usr-003", "nom": "Marc Vila", "email": "marc.vila@example.com", "rol": "Dissenyador", "dataAlta": "2026-02-10", "puntuacio": 90, "destacat": true, "actiu": true, "descripcio": "Disseny UI/UX i accessibilitat." },
    { "id": "usr-004", "nom": "Anna Soler", "email": "anna.soler@example.com", "rol": "Gestor", "dataAlta": "2026-03-05", "puntuacio": 78, "destacat": false, "actiu": true, "descripcio": "Gestora de projectes." },
    { "id": "usr-005", "nom": "Jordi Serra", "email": "jordi.serra@example.com", "rol": "Analista", "dataAlta": "2026-03-12", "puntuacio": 92, "destacat": true, "actiu": true, "descripcio": "Analista de dades." }
  ],
  "emailsExistents": [
    "hector@example.com",
    "laura.gomez@example.com",
    "admin@example.com"
  ]
}
```

**`src/environments/environment.ts`:**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:4301'
};
```

**`src/app/models/usuari.model.ts`:**
```typescript
export type RolUsuari = 'Administrador' | 'Desenvolupador' | 'Dissenyador' | 'Gestor' | 'Analista' | 'Tots';

// Model Intern
export interface Usuari {
  id: string;
  nom: string;
  email: string;
  rol: RolUsuari;
  dataAlta: string;
  puntuacio: number;
  destacat?: boolean;
  actiu?: boolean;
  descripcio?: string;
}

// Model API REST
export interface UsuariApiResponse {
  id: string;
  nom?: string;
  name?: string;
  email: string;
  rol?: string;
  dataAlta?: string;
  puntuacio?: number;
  destacat?: boolean;
  actiu?: boolean;
  descripcio?: string;
}

export type EstatServei = 'inicial' | 'carregant' | 'exit' | 'error';

export interface EstatUsuaris {
  estat: EstatServei;
  usuaris: Usuari[];
  error?: string;
}

export interface NouUsuari {
  nom: string;
  email: string;
  rol: RolUsuari;
  puntuacio: number;
  descripcio?: string;
}
```

**`src/app/adaptadors/usuari.adaptador.ts`:**
```typescript
import { Usuari, UsuariApiResponse } from '../models/usuari.model';

const ROLES_NORMALITZATS: Record<string, any> = {
  admin: 'Administrador',
  developer: 'Desenvolupador',
  designer: 'Dissenyador',
  manager: 'Gestor',
  analyst: 'Analista'
};

function normalitzaRol(rol: string | undefined): any {
  const net = (rol ?? '').trim().toLowerCase();
  return ROLES_NORMALITZATS[net] || (rol?.trim() ?? 'Desenvolupador');
}

function numeroSegur(valor: unknown, perDefecte = 50): number {
  const n = Number(valor);
  return Number.isFinite(n) ? n : perDefecte;
}

export function adaptarUsuariApi(api: UsuariApiResponse): Usuari {
  return {
    id: String(api.id || Date.now()),
    nom: (api.nom || api.name || 'Sense Nom').trim(),
    email: (api.email || '').trim().toLowerCase(),
    rol: normalitzaRol(api.rol),
    dataAlta: api.dataAlta || new Date().toISOString().split('T')[0],
    puntuacio: numeroSegur(api.puntuacio, 50),
    destacat: api.destacat === true,
    actiu: api.actiu !== false,
    descripcio: (api.descripcio || 'Sense biografia disponible.').trim()
  };
}

export function adaptarUsuarisApi(llista: UsuariApiResponse[]): Usuari[] {
  return llista.map(adaptarUsuariApi);
}
```

**`src/app/validacions/comuns.validators.ts` i `src/app/validacions/usuari.validators.ts`:**
```typescript
// comuns.validators.ts
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function senseParaula(paraula: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const text = String(control.value || '').toLowerCase();
    return text.includes(paraula.toLowerCase()) ? { paraulaProhibida: { paraula } } : null;
  };
}

// usuari.validators.ts
import { AsyncValidatorFn } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable, of, timer } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';

export function emailDisponible(http: HttpClient, apiUrl: string): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors null |> => {
    const email = String(control.value || '').trim();
    if (!email || !email.includes('@')) return of(null);

    return timer(500).pipe(
      switchMap(() =>
        http.get<string[]>(`${apiUrl}/emailsExistents`).pipe(
          map(emails => emails.includes(email) ? { emailDuplicat: { email } } : null),
          catchError(() => of(null))
        )
      )
    );
  };
}
```

**`src/app/services/historial-cerques.service.ts`:**
```typescript
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HistorialCerquesService {
  private readonly CLAU_STORAGE = 'eac3_historial_cerques';
  private readonly _historial = signal<string[]>(this.carregarHistorial());
  readonly historial = this._historial.asReadonly();

  afegirCerca(terme: string): void {
    const net = terme.trim();
    if (!net || net.length < 3) return;

    const actuals = this._historial();
    if (actuals[0] === net) return;

    const nouHistorial = [net, ...actuals.filter(t => t !== net)].slice(0, 5);
    this._historial.set(nouHistorial);
    this.desarStorage(nouHistorial);
  }

  netejar(): void {
    this._historial.set([]);
    this.desarStorage([]);
  }

  private carregarHistorial(): string[] {
    try {
      const dades = localStorage.getItem(this.CLAU_STORAGE);
      return dades ? JSON.parse(dades) : [];
    } catch {
      return [];
    }
  }

  private desarStorage(llista: string[]): void {
    try {
      localStorage.setItem(this.CLAU_STORAGE, JSON.stringify(llista));
    } catch {
      // Gestió segura si localStorage no està disponible
    }
  }
}
```

**`src/app/components/formulari-usuari/formulari-usuari.component.ts`:**
```typescript
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { senseParaula } from '../../validacions/comuns.validators';
import { emailDisponible } from '../../validacions/usuari.validators';
import { HistorialCerquesService } from '../../services/historial-cerques.service';
import { UsuariService } from '../../services/usuari.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-formulari-usuari',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulari-usuari.component.html',
  styleUrl: './formulari-usuari.component.scss'
})
export class FormulariUsuariComponent {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  readonly usuariService = inject(UsuariService);
  readonly historialService = inject(HistorialCerquesService);

  readonly enviant = signal(false);

  readonly formulari = this.fb.group({
    terme: ['', [Validators.minLength(3), senseParaula('admin')]],
    emailAlta: ['', [Validators.required, Validators.email], [emailDisponible(this.http, environment.apiUrl)]],
    nomAlta: ['', [Validators.required, Validators.minLength(4)]],
    rolAlta: ['Desenvolupador', Validators.required],
    puntuacioAlta: [80, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  executarCerca(): void {
    const terme = this.formulari.controls.terme.value || '';
    this.historialService.afegirCerca(terme);
    this.usuariService.cercar({ terme, rol: 'Tots' });
  }

  reutilitzarCerca(terme: string): void {
    this.formulari.controls.terme.setValue(terme);
    this.executarCerca();
  }

  crearNouUsuari(): void {
    if (this.formulari.invalid || this.formulari.pending) return;

    this.enviant.set(true);
    const nou = {
      nom: this.formulari.controls.nomAlta.value!,
      email: this.formulari.controls.emailAlta.value!,
      rol: this.formulari.controls.rolAlta.value! as any,
      puntuacio: this.formulari.controls.puntuacioAlta.value!
    };

    this.usuariService.crearUsuari(nou).subscribe({
      next: () => {
        alert('Usuari creat amb èxit!');
        this.enviant.set(false);
      },
      error: () => this.enviant.set(false)
    });
  }
}
```

---

### 5.4. Branch ra4-navegacio

Evolució cap a una SPA completa amb rutes, guàrdies de seguretat, càrrega diferida, precàrrega i optimització del rendiment de renderitzat.

```bash
npm install @angular/cdk@^22.0.0
ng generate service services/auth --skip-tests
ng generate guard guards/auth --functional --skip-tests
ng generate component components/breadcrumbs --skip-tests
ng generate component pages/cataleg-usuaris --skip-tests
ng generate component pages/detall-usuari-page --skip-tests
ng generate component pages/login --skip-tests
ng generate component pages/admin-nou-usuari --skip-tests
ng generate component pages/admin-gestio --skip-tests
```

**`src/app/services/usuari.service.ts` (ampliat amb `obtenirUsuariPerId`):**
```typescript
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, Subject, of } from 'rxjs';
import { switchMap, map, catchError, tap, retry } from 'rxjs/operators';
import { Usuari, UsuariApiResponse, EstatUsuaris, NouUsuari } from '../models/usuari.model';
import { adaptarUsuariApi, adaptarUsuarisApi } from '../adaptadors/usuari.adaptador';
import { environment } from '../../environments/environment';

export interface CriterisCercaUsuari {
  terme: string;
  rol: string;
}

@Injectable({ providedIn: 'root' })
export class UsuariService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/usuaris`;

  private readonly criterisInicials: CriterisCercaUsuari = { terme: '', rol: 'Tots' };
  private readonly criteris$ = new Subject<CriterisCercaUsuari>();
  private darrersCriteris = this.criterisInicials;

  private readonly estatSignal = signal<EstatUsuaris>({ estat: 'inicial', usuaris: [] });
  readonly estat = this.estatSignal.asReadonly();

  constructor() {
    this.criteris$.pipe(
      tap(criteris => {
        this.darrersCriteris = criteris;
        this.estatSignal.set({ estat: 'carregant', usuaris: [] });
      }),
      switchMap(criteris => this.obtenirUsuarisApi(criteris).pipe(
        map((usuaris): EstatUsuaris => ({ estat: 'exit', usuaris })),
        catchError((err: HttpErrorResponse) => of<EstatUsuaris>({
          estat: 'error',
          usuaris: [],
          error: this.gestionarError(err)
        }))
      ))
    ).subscribe(estat => this.estatSignal.set(estat));
  }

  carregarTot(): void {
    this.cercar(this.criterisInicials);
  }

  cercar(criteris: CriterisCercaUsuari): void {
    this.criteris$.next({ terme: criteris.terme.trim(), rol: criteris.rol });
  }

  reintentar(): void {
    this.criteris$.next(this.darrersCriteris);
  }

  obtenirUsuariPerId(id: string): Observable<Usuari> {
    return this.http.get<UsuariApiResponse>(`${this.apiUrl}/${id}`).pipe(
      map(adaptarUsuariApi)
    );
  }

  crearUsuari(nou: NouUsuari): Observable<Usuari> {
    return this.http.post<UsuariApiResponse>(this.apiUrl, nou).pipe(
      map(adaptarUsuariApi),
      tap(() => this.reintentar())
    );
  }

  private obtenirUsuarisApi(criteris: CriterisCercaUsuari): Observable<Usuari[]> {
    let params = new HttpParams();
    if (criteris.rol && criteris.rol !== 'Tots') {
      params = params.set('rol', criteris.rol);
    }

    return this.http.get<UsuariApiResponse[]>(this.apiUrl, { params }).pipe(
      retry({ count: 2, delay: 1000 }),
      map(adaptarUsuarisApi),
      map(usuaris => this.filtrarPerText(usuaris, criteris.terme))
    );
  }

  private filtrarPerText(usuaris: Usuari[], terme: string): Usuari[] {
    const text = terme.trim().toLowerCase();
    if (!text) return usuaris;
    return usuaris.filter(u => u.nom.toLowerCase().includes(text) || u.email.toLowerCase().includes(text));
  }

  private gestionarError(err: HttpErrorResponse): string {
    if (err.status === 0) return "No es pot connectar amb l'API. Executa 'npm run api'.";
    if (err.status === 404) return "Recurs no trobat a la URL especificada.";
    return `Error de servidor (${err.status}): ${err.message}`;
  }
}
```

**`src/app/services/auth.service.ts`:**
```typescript
import { Injectable, computed, signal } from '@angular/core';

export interface UsuariAutenticat {
  email: string;
  nom: string;
  rol: 'Administrador';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'ioc_eac4_sessio_usuari';

  readonly CREDENCIALS_DEMO = {
    email: 'admin@ioc.cat',
    password: 'ioc2026'
  };

  private readonly usuariSignal = signal<UsuariAutenticat null |>(this.recuperarSessio());

  readonly usuariActual = this.usuariSignal.asReadonly();
  readonly estaAutenticat = computed(() => this.usuariSignal() !== null);

  login(email: string, password: string): boolean {
    const emailNet = email.trim().toLowerCase();

    if (emailNet === this.CREDENCIALS_DEMO.email && password === this.CREDENCIALS_DEMO.password) {
      const usuari: UsuariAutenticat = {
        email: emailNet,
        nom: 'Hector Admin (IOC)',
        rol: 'Administrador'
      };
      this.usuariSignal.set(usuari);
      sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(usuari));
      return true;
    }

    return false;
  }

  logout(): void {
    this.usuariSignal.set(null);
    sessionStorage.removeItem(this.STORAGE_KEY);
  }

  private recuperarSessio(): UsuariAutenticat | null {
    try {
      const raw = sessionStorage.getItem(this.STORAGE_KEY);
      return raw ? (JSON.parse(raw) as UsuariAutenticat) : null;
    } catch {
      return null;
    }
  }
}
```

**`src/app/guards/auth.guard.ts`:**
```typescript
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.estaAutenticat()) {
    return true;
  }

  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
  });
};
```

**`src/app/components/breadcrumbs/breadcrumbs.component.ts`:**
```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs/operators';

export interface BreadcrumbItem {
  etiqueta: string;
  url: string;
}

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './breadcrumbs.component.html',
  styleUrl: './breadcrumbs.component.scss'
})
export class BreadcrumbsComponent {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  readonly molles = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.construirBreadcrumbs(this.activatedRoute.root))
    ),
    { initialValue: [] }
  );

  private construirBreadcrumbs(
    route: ActivatedRoute,
    urlAcumulada = '',
    resultat: BreadcrumbItem[] = []
  ): BreadcrumbItem[] {
    const fills = route.children;
    if (!fills || fills.length === 0) {
      return resultat;
    }

    for (const fill of fills) {
      const segmentUrl = fill.snapshot.url.map(s => s.path).join('/');
      if (segmentUrl) {
        urlAcumulada += `/${segmentUrl}`;
      }

      const etiqueta = fill.snapshot.data['breadcrumb'] as string | undefined;
      if (etiqueta && !resultat.some(r => r.url === urlAcumulada)) {
        resultat.push({ etiqueta, url: urlAcumulada });
      }

      return this.construirBreadcrumbs(fill, urlAcumulada, resultat);
    }

    return resultat;
  }
}
```

**`src/app/pages/cataleg-usuaris/cataleg-usuaris.component.ts`:**
```typescript
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BarraFiltresUsuariComponent, FiltresUsuari } from '../../components/barra-filtres-usuari/barra-filtres-usuari.component';
import { LlistaUsuarisComponent } from '../../components/llista-usuaris/llista-usuaris.component';
import { DetallUsuariComponent } from '../../components/detall-usuari/detall-usuari.component';
import { Usuari } from '../../models/usuari.model';
import { UsuariService } from '../../services/usuari.service';
import { HistorialCerquesService } from '../../services/historial-cerques.service';

@Component({
  selector: 'app-cataleg-usuaris',
  standalone: true,
  imports: [BarraFiltresUsuariComponent, LlistaUsuarisComponent, DetallUsuariComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cataleg-usuaris.component.html',
  styleUrl: './cataleg-usuaris.component.scss'
})
export class CatalegUsuarisComponent implements OnInit {
  readonly usuariService = inject(UsuariService);
  readonly historialService = inject(HistorialCerquesService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly usuariSeleccionat = signal<Usuari undefined |>(undefined);

  ngOnInit(): void {
    const q = this.route.snapshot.queryParamMap.get('q') ?? '';
    const rol = this.route.snapshot.queryParamMap.get('rol') ?? 'Tots';
    this.usuariService.cercar({ terme: q, rol });
  }

  actualitzaFiltres(filtres: FiltresUsuari): void {
    this.usuariService.cercar({ terme: filtres.text, rol: filtres.rol });

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: filtres.text.trim() || null,
        rol: filtres.rol !== 'Tots' ? filtres.rol : null
      },
      queryParamsHandling: 'merge'
    });
  }

  seleccionaUsuari(usuari: Usuari): void {
    this.usuariSeleccionat.set(usuari);
  }

  tancaDetall(): void {
    this.usuariSeleccionat.set(undefined);
  }
}
```

**`src/app/pages/cataleg-usuaris/cataleg-usuaris.component.html` (amb `@defer`):**
```html
<div class="cataleg-layout">
  @if (usuariService.estat().estat === 'error') {
    <section class="banner-error zona-completa" role="alert" aria-live="assertive">
      <h2>❌ Error en la comunicació amb el servidor</h2>
      <p>{{ usuariService.estat().error }}</p>
      <button type="button" (click)="usuariService.reintentar()" class="btn-reintentar">
        🔄 Reintentar petició
      </button>
    </section>
  }

  <section class="zona-filtres zona-completa">
    <app-barra-filtres-usuari (filtresCanviats)="actualitzaFiltres($event)" />
  </section>

  <section class="columna-llistat">
    @if (usuariService.estat().estat === 'carregant') {
      <div class="estat-carregant" role="status" aria-live="polite">
        <div class="spinner" aria-hidden="true"></div>
        <p>Carregant dades des de l'API REST...</p>
      </div>
    }

    @if (usuariService.estat().estat === 'exit') {
      <div class="resultats">
        <h2>
          Llistat d'Usuaris
          <span class="comptador">{{ usuariService.estat().usuaris.length }} resultats</span>
        </h2>

        <app-llista-usuaris
          [usuaris]="usuariService.estat().usuaris"
          [usuariSeleccionatId]="usuariSeleccionat()?.id"
          (selecciona)="seleccionaUsuari($event)" />
      </div>
    }
  </section>

  <aside class="columna-detall">
    <app-detall-usuari [usuari]="usuariSeleccionat()" (tancar)="tancaDetall()" />
  </aside>

  <div class="zona-completa">
    @defer (on viewport) {
      <aside class="bloc-secundari-defer" aria-label="Informació i estadístiques del catàleg">
        <h3>Resum d'optimització i rendiment (Bloc &#64;defer)</h3>
        <p>
          Aquest bloc secundari s'ha carregat de manera diferida en entrar al viewport de l'usuari
          mitjançant la sintaxi nativa <code>&#64;defer (on viewport)</code> d'Angular.
        </p>
      </aside>
    } @placeholder {
      <div class="defer-placeholder">Desplaça't avall per carregar les estadístiques...</div>
    } @loading (minimum 200ms) {
      <div class="defer-loading">Carregant mòdul d'estadístiques...</div>
    }
  </div>
</div>
```

**`src/app/pages/detall-usuari-page/detall-usuari-page.component.ts`:**
```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap } from 'rxjs';
import { UsuariService } from '../../services/usuari.service';
import { EtiquetaRolComponent } from '../../components/etiqueta-rol/etiqueta-rol.component';
import { Usuari } from '../../models/usuari.model';

export type PestanyaDetall = 'perfil' | 'rols' | 'activitat';

interface EstatDetall {
  carregant: boolean;
  usuari: Usuari | null;
  error: string | null;
}

@Component({
  selector: 'app-detall-usuari-page',
  standalone: true,
  imports: [DatePipe, RouterLink, EtiquetaRolComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './detall-usuari-page.component.html',
  styleUrl: './detall-usuari-page.component.scss'
})
export class DetallUsuariPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly usuariService = inject(UsuariService);

  readonly estat = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('id') ?? ''),
      switchMap(id =>
        this.usuariService.obtenirUsuariPerId(id).pipe(
          map((usuari): EstatDetall => ({ carregant: false, usuari, error: null })),
          catchError(() =>
            of<EstatDetall>({
              carregant: false,
              usuari: null,
              error: `No s'ha pogut carregar l'usuari amb identificador "${id}".`
            })
          )
        )
      )
    ),
    { initialValue: { carregant: true, usuari: null, error: null } }
  );

  readonly pestanyaActiva = toSignal(
    this.route.queryParamMap.pipe(
      map(params => {
        const tab = params.get('tab');
        return tab === 'rols' || tab === 'activitat' ? tab : 'perfil';
      })
    ),
    { initialValue: 'perfil' as PestanyaDetall }
  );

  tornarAlCataleg(): void {
    this.router.navigate(['/usuaris']);
  }
}
```

**`src/app/pages/login/login.component.ts`:**
```typescript
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly authService = inject(AuthService);

  readonly missatgeError = signal<string | null>(null);

  readonly formulari = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  iniciarSessio(): void {
    if (this.formulari.invalid) return;

    const { email, password } = this.formulari.getRawValue();
    const ok = this.authService.login(email, password);

    if (!ok) {
      this.missatgeError.set('Credencials incorrectes. Revisa el correu i la contrasenya simulada.');
      return;
    }

    this.missatgeError.set(null);

    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/admin/gestio';
    this.router.navigateByUrl(returnUrl);
  }
}
```

**`src/app/pages/admin.routes.ts`:**
```typescript
import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'gestio',
    pathMatch: 'full'
  },
  {
    path: 'gestio',
    loadComponent: () =>
      import('./admin-gestio/admin-gestio.component').then(m => m.AdminGestioComponent),
    data: { breadcrumb: 'Panell de gestió' }
  },
  {
    path: 'nou',
    loadComponent: () =>
      import('./admin-nou-usuari/admin-nou-usuari.component').then(m => m.AdminNouUsuariComponent),
    data: { breadcrumb: 'Nou usuari' }
  }
];
```

**`src/app/app.routes.ts`:**
```typescript
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'usuaris',
    pathMatch: 'full'
  },
  {
    path: 'usuaris',
    loadComponent: () =>
      import('./pages/cataleg-usuaris/cataleg-usuaris.component').then(m => m.CatalegUsuarisComponent),
    data: { breadcrumb: 'Catàleg d’usuaris' }
  },
  {
    path: 'usuaris/:id',
    loadComponent: () =>
      import('./pages/detall-usuari-page/detall-usuari-page.component').then(m => m.DetallUsuariPageComponent),
    data: { breadcrumb: 'Detall de l’usuari' }
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(m => m.LoginComponent),
    data: { breadcrumb: 'Iniciar sessió' }
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/admin.routes').then(m => m.ADMIN_ROUTES),
    data: { breadcrumb: 'Administració' }
  },
  {
    path: '**',
    redirectTo: 'usuaris'
  }
];
```

**`src/app/app.config.ts`:**
```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(routes, withPreloading(PreloadAllModules))
  ]
};
```

**`src/app/components/llista-usuaris/llista-usuaris.component.ts` i `.html` (Virtual Scroll CDK + `OnPush`):**
```typescript
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Usuari } from '../../models/usuari.model';
import { TargetaUsuariComponent } from '../targeta-usuari/targeta-usuari.component';

@Component({
  selector: 'app-llista-usuaris',
  standalone: true,
  imports: [ScrollingModule, TargetaUsuariComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './llista-usuaris.component.scss',
  templateUrl: './llista-usuaris.component.html',
})
export class LlistaUsuarisComponent {
  @Input({ required: true }) usuaris: Usuari[] = [];
  @Input() usuariSeleccionatId?: string;
  @Output() selecciona = new EventEmitter<Usuari>();

  propagaSeleccio(usuari: Usuari): void {
    this.selecciona.emit(usuari);
  }
}
```

```html
@if (usuaris.length > 0) {
  <cdk-virtual-scroll-viewport
    itemSize="190"
    class="viewport-usuaris"
    aria-label="Llistat virtualitzat d'usuaris enregistrats">
    <div *cdkVirtualFor="let usuari of usuaris" class="item-virtual">
      <app-targeta-usuari
        [usuari]="usuari"
        [seleccionat]="usuari.id === usuariSeleccionatId"
        (selecciona)="propagaSeleccio($event)" />
    </div>
  </cdk-virtual-scroll-viewport>
} @else {
  <p class="sense-resultats" role="status">No s'ha trobat cap usuari amb aquests criteris.</p>
}
```

**Validació i pujada a Git (`ra4-navegacio`):**
```bash
npm run build
git switch ra4-navegacio
git add .
git commit -m "feat(ra4): completar navegació SPA, guards, lazy loading, preloading i optimitzacions"
git push -u origin ra4-navegacio
```
------------------------------------------------------

## 6. Estructura del Projecte

```text
ioc-angular-gestor-usuario-hector-jimenez/
├── .github/                                     # Workflows i accions de CI/CD
├── public/                                      # Recursos estàtics públics
├── tools/
│   └── api/
│       └── usuaris.json                         # Base de dades simulada per a json-server (port 4301)
├── docs/
│   ├── formularis.md                            # Documentació de Formularis Reactius
│   ├── models.md                                # Documentació de Models i Adaptadors
│   └── serveis.md                               # Documentació del Servei HTTP
├── src/
│   ├── environments/
│   │   └── environment.ts                       # Configuració de l'URL base de l'API
│   ├── app/
│   │   ├── adaptadors/
│   │   │   └── usuari.adaptador.ts              # Normalització de dades externes API -> Model intern
│   │   ├── components/
│   │   │   ├── barra-filtres-usuari/            # Formulari de cerca per text i filtratge per rol
│   │   │   │     ├── barra-filtres-usuari.component.ts
│   │   │   │     ├── barra-filtres-usuari.component.html
│   │   │   │     └── barra-filtres-usuari.component.scss
│   │   │   ├── breadcrumbs/                     # Fil d'Ariadna dinàmic basat en l'arbre de rutes actives
│   │   │   │     ├── breadcrumbs.component.ts
│   │   │   │     ├── breadcrumbs.component.html
│   │   │   │     └── breadcrumbs.component.scss
│   │   │   ├── detall-usuari/                   # Panell lateral de vista ràpida de l'usuari seleccionat
│   │   │   │     ├── detall-usuari.component.ts
│   │   │   │     ├── detall-usuari.component.html
│   │   │   │     └── detall-usuari.component.scss
│   │   │   ├── etiqueta-rol/                    # Etiqueta visual per al rol i estat destacat
│   │   │   │     ├── etiqueta-rol.component.ts
│   │   │   │     ├── etiqueta-rol.component.html
│   │   │   │     └── etiqueta-rol.component.scss
│   │   │   ├── formulari-usuari/                # Formulari reactiu d'alta amb validació síncrona i asíncrona
│   │   │   │     ├── formulari-usuari.component.ts
│   │   │   │     ├── formulari-usuari.component.html
│   │   │   │     └── formulari-usuari.component.scss
│   │   │   ├── llista-usuaris/                  # Llistat optimitzat amb OnPush i CDK Virtual Scroll
│   │   │   │     ├── llista-usuaris.component.ts
│   │   │   │     ├── llista-usuaris.component.html
│   │   │   │     └── llista-usuaris.component.scss
│   │   │   └── targeta-usuari/                  # Targeta individual amb OnPush i enllaç a /usuaris/:id
│   │   │         ├── targeta-usuari.component.ts
│   │   │         ├── targeta-usuari.component.html
│   │   │         └── targeta-usuari.component.scss
│   │   ├── guards/
│   │   │   └── auth.guard.ts                    # Guard funcional CanActivateFn (protecció /admin i returnUrl)
│   │   ├── mocks/
│   │   │   └── dades-usuaris.mock.ts            # Recull de dades simulades de suport
│   │   ├── models/
│   │   │   └── usuari.model.ts                  # Interfícies i tipus del domini (Usuari, RolUsuari, etc.)
│   │   ├── pages/
│   │   │   ├── admin-gestio/                    # Vista protegida /admin/gestio (panell de resum)
│   │   │   │     ├── admin-gestio.component.html
│   │   │   │     ├── admin-gestio.component.scss
│   │   │   │     └── admin-gestio.component.ts
│   │   │   ├── admin-nou-usuari/                # Vista protegida /admin/nou (alta d'usuaris)
│   │   │   │     ├── admin-nou-usuari.component.html
│   │   │   │     ├── admin-nou-usuari.component.scss
│   │   │   │     └── admin-nou-usuari.component.ts
│   │   │   ├── cataleg-usuaris/                 # Vista pública /usuaris (catàleg, queryParams i @defer)
│   │   │   │     ├── cataleg-usuaris.component.html
│   │   │   │     ├── cataleg-usuaris.component.scss
│   │   │   │     └── cataleg-usuaris.component.ts
│   │   │   ├── detall-usuari-page/              # Vista pública /usuaris/:id (detall i pestanyes queryParams)
│   │   │   │     ├── detall-usuari-page.component.html
│   │   │   │     ├── detall-usuari-page.component.scss
│   │   │   │     └── detall-usuari-page.component.ts
│   │   │   ├── login/                           # Vista pública /login (autenticació simulada)
│   │   │   │     ├── login.component.html
│   │   │   │     ├── login.component.scss
│   │   │   │     └── login.component.ts
│   │   │   └── admin.routes.ts                  # Submapa de rutes lazy de la secció /admin (loadChildren)
│   │   ├── services/
│   │   │   ├── auth.service.ts                  # Autenticació simulada amb Signals i sessionStorage
│   │   │   ├── historial-cerques.service.ts     # Persistència de cerques recents a localStorage
│   │   │   └── usuari.service.ts                # Comunicació HTTP REST amb RxJS switchMap i Signals
│   │   ├── validacions/
│   │   │   ├── comuns.validators.ts             # Validadors síncrons reutilitzables
│   │   │   ├── usuari.validators.ts             # Validador asíncron de disponibilitat de correu
│   │   │   └── index.ts                         # Exportació centralitzada de validadors
│   │   ├── app.component.ts                     # Lògica del component arrel i control de sessió
│   │   ├── app.component.html                   # Capçalera, navegació principal, breadcrumbs i router-outlet
│   │   ├── app.component.scss                   # Estils globals del contenidor principal SPA
│   │   ├── app.config.ts                        # Configuració standalone (HttpClient + PreloadAllModules)
│   │   └── app.routes.ts                        # Mapa principal de rutes, guards, lazy loading i comodí **
│   ├── index.html                               # Document HTML arrel
│   ├── main.ts                                  # Punt d'entrada de l'aplicació
│   └── styles.scss                              # Estils globals
├── angular.json                                 # Configuració de l'Angular CLI
├── package.json                                 # Manifest de dependències i scripts
├── tsconfig.json                                # Configuració base de TypeScript
├── README.md                                    # Documentació principal del projecte
└── .gitignore                                   # Fitxers exclosos de Git
```

------------------------------------------------------

## 7. Tecnologies Utilitzades

* **Frontend:** Angular 22 (Standalone Components, Signals, Router, `@defer`), TypeScript, HTML5, CSS3 / SCSS
* **Optimització UI:** Angular CDK (`@angular/cdk/scrolling`)
* **Programació Reactiva i API:** RxJS (`switchMap`, `retry`, `catchError`), `HttpClient`, `json-server`
* **Entorn i Control de Versions:** Node.js, npm, Vitest, Visual Studio Code, Git, GitHub

------------------------------------------------------

## 8. Autor i Llicència

Desenvolupat per **Hector Jimenez Cruz**.

Projecte creat sota la llicència MIT — consulta el fitxer `LICENSE` per a més detalls.

------------------------------------------------------

