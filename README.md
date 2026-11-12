# 

<h1 align="center">Gestor d'usuaris</h1>

<p align="justify">
  <b>Aquest repositori conté un sistema de gestió d'usuaris dissenyat per administrar el registre, la visualització i el control de rols de manera eficient. L'aplicació permet la consulta, cerca i gestió d'usuaris amb filtres combinats per rol i cerca reactiva per nom o correu electrònic, comptador dinàmic de resultats i un panell lateral de detall seleccionat.
  <br />
  Amb la integració l'aplicació es connecta a una API REST local (<code>json-server</code>) mitjançant <code>HttpClient</code>, normalitza les dades externes a través d'un adaptador propi i gestiona de manera reactiva (amb Signals i RxJS <code>switchMap</code>) els estats de càrrega, èxit i error amb opció de reintentar. A més, incorpora formularis reactius avançats per donar d'alta nous usuaris (peticions <code>POST</code>) amb validacions síncrones i validació asíncrona de disponibilitat d'email, així com un historial de cerques persistent emmagatzemat a <code>localStorage</code>.</b>
</p>

------------------------------------------------------

## 📑 Índex de Continguts

- [1. Sobre el Projecte](#1-sobre-el-projecte)
- [2. Requisits del Sistema](#2-requisits-del-sistema)
- [3. Scripts Disponibles](#3-scripts-disponibles)
- [4. Guia d'Instal·lació](#4-guia-dinstallació)
  - [4.1. Branch ra1-setup](#41-branch-ra1-setup)
  - [4.2. Branch ra2-components](#42-branch-ra2-components)
  - [4.3. Branch ra3-serveis](#43-branch-ra3-serveis)
  - [4.4. Branch ra4-navegacio](#44-branch-ra4-navegacio)
- [5. Estructura del Projecte](#5-estructura-del-projecte)
- [6. Tecnologies Utilitzades](#6-tecnologies-utilitzades)
- [7. Autors i Llicència](#7-autors-i-llicència)

------------------------------------------------------

## 1. Sobre el Projecte

**ra1-setup**
Aquest projecte ha estat creat com a part del mòdul de desenvolupament web. L'objectiu principal és oferir una interfície interactiva construïda amb **Angular** que es comunica amb serveis REST i utilitza bones pràctiques d'arquitectura de programari.

**ra2-components**
Aquest repositori conté un sistema de gestió d'usuaris dissenyat per administrar el registre, l'autenticació i el control de rols de manera eficient. Aquesta aplicació per a la visualització, cerca i gestió d'usuaris amb filtres per rol i cerca per nom/email, comptador dinàmic i panell de detall seleccionat.

**ra3-serveis**
En aquesta branca s'ha integrat l'aplicació amb serveis externs mitjançant `HttpClient` i una API local simulada amb `json-server`. S'han separat els models de resposta d'API i els models interns mitjançant un adaptador normalitzador, i s'ha implementat un servei centralitzat amb peticions `GET` i `POST`, gestió reactiva d'estats (`carregant`, `exit` i `error` amb opció de reintent) mitjançant Signals i fluxos de cerca amb RxJS switchMap. A més, s'han incorporat formularis reactius amb validacions síncrones i asíncrones (amb debounce) i persistència de l'historial de cerques a `localStorage`.

**ra4-navegacio**

------------------------------------------------------

## 2. Requisits del Sistema

Abans de començar, assegura't de tenir instal·lades les següents eines al teu entorn local:

* **Node.js**: `v24.15.0` o superior (LTS)
* **NPM**: `v10.x` o superior
* **Angular CLI**: `v19.x` o superior (`npm install -g @angular/cli`)
* **Git** per al control de versions

**Taula d'aplicatius**

| Eina | Versió | Comprovar | Descripció |
| :--- | :---: | ---: | ---: |
| Node.js | 24.21.0 | node --version | Motor JavaScript |
| npm | 11.19.0 | npm --version | Gestor paquets |
| Angular CLI | 22.2.0 | ng version | Eina línia d'ordres |
| VS Code | 1.139.1 | code --version | Editor codi |
| Git | 2.55.0 | git --version | Control versions |
| Navegador | Chrome compatible Angular 22 | Obrir navegador | DevTools |

**URL Oficials Per Descarregar**

- [Node.js](https://nodejs.org)

- [Angular CLI](https://angular.dev/cli)

- [VS Code](https://code.visualstudio.com)

- [Git](https://git-scm.com)

**Extensions VS Code recomanades**

- **Angular Language Service**: *Autocompletat plantilles*

- **ESLint**: *Detecció errors qualitat*

- **Prettier**: *Format automàtic*

- **GitLens**: *Visualització Git*

- **Path Intellisense**: *Autocompletat rutes*

------------------------------------------------------

## 3. Scripts Disponibles

| Comanda | Descripció |
| :--- | ---: |
| `npm start` / `ng serve` | Executa el servidor local de desenvolupament. |
| `ng build` | Compila l'aplicació i genera els arxius de producció a /dist. |
| `ng test` | Executa les proves unitàries (unit tests). |
| `ng lint` | Analitza el codi a la cerca d'errors d'estil i sintaxi. |


| Carpetes principals | Descripció |
| :--- | ---: |
| `src/app/` | Components i codi de l'aplicació |
| `public/` | Recursos estàtics (imatges, fonts, favicon.ico); en versions antigues d'Angular aquesta carpeta era `src/assets/` |
| `node_modules/` | Dependències npm (NO pujar a Git) |


Fitxers clau:
| Comanda | Descripció |
| :--- | ---: |
| `angular.json` | Configuració Angular CLI (aquí queda registrat que els components es generen amb estil SCSS i noms `*.component.*`) |
| `package.json` | Dependències i scripts `npm` |
| `tsconfig.json` | Configuració TypeScript |
| `.gitignore` | Fitxers exclosos de Git (ja inclou `/node_modules`, `/dist` i `/.angular/cache`) |
| `src/app/app.component.ts` | Component arrel. Amb Angular 22 la classe generada es diu App, tot i que el fitxer conserva el nom `app.component.ts` |
| `src/app/app.config.ts` | Configuració global de l'aplicació (proveïdors, entre ells provideRouter(routes)) |
| `src/app/app.routes.ts` | Mapa de rutes, de moment buit |
| `src/main.ts` | Punt d'entrada: bootstrapApplication(App, appConfig) |


- Verificarem el contingut dels de diferents fitxers.

Obriu `src/app/app.component.ts` i observeu el contingut generat:

```bash
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  protected readonly title = signal('ioc-angular-prova-git-hector');
}
```

Obriu `C:\ZPublico\Repositorios_GitHub\prova-git\ioc-angular-prova-git-hector\package.json`.

```bash
{
  "name": "ioc-angular-prova-git-hector",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  },
  "private": true,
  "packageManager": "npm@11.12.1",
  "dependencies": {
    "@angular/common": "^22.1.0",
    "@angular/compiler": "^22.1.0",
    "@angular/core": "^22.1.0",
    "@angular/forms": "^22.1.0",
    "@angular/platform-browser": "^22.1.0",
    "@angular/router": "^22.1.0",
    "rxjs": "~7.8.0",
    "tslib": "^2.3.0"
  },
  "devDependencies": {
    "@angular/build": "^22.1.7",
    "@angular/cli": "^22.1.7",
    "@angular/compiler-cli": "^22.1.0",
    "jsdom": "^28.0.0",
    "prettier": "^3.8.1",
    "typescript": "~6.0.2",
    "vitest": "^4.0.8"
  }
}
```

------------------------------------------------------

## 4. Guia d'Instal·lació

Una vegada feta en el [2. Requisits del Sistema](#2-requisits-del-sistema), podrem verificar versions d'eines amb les següents comandes o el executable que deixo en el repositori.

```bash
# Windows PowerShell
node --version
npm --version
ng version
git --version
code --version
```

Un altre pas que s'ha de fer és revisar les característiques del sistema operatiu com l'espai disponible que és es té per treballar, per poder realitzar deixo les següents comandes o l'executable que deixo en el repositori.

```bash
# Informació Completa del Sistema Operatiu
systeminfo | findstr /I /C:"OS" /C:"Sistema"

# Nom del Sistema Operatiu
systeminfo | findstr /B /C:"Nombre del sistema operativo" /C:"Versión del sistema operativo"

# Sistema Operatiu i Versió
powershell -Command "Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version"

# Verificar espai disponible
powershell -Command "Get-PSDrive C | Select-Object Used, Free"

# erificar espai disponible amb GB
powershell -Command "Get-PSDrive C | Select-Object @{Name='Used (GB)'; Expression={[math]::Round($_.Used / 1GB, 2)}}, @{Name='Free (GB)'; Expression={[math]::Round($_.Free / 1GB, 2)}}"
```

- **Checklist de requisits del sistema**

**Maquinari**
- [ ] CPU: _____ nuclis, _____ GHz (mínim 2)
- [ ] RAM: _____ GB (mínim 4, recomanat 8-16)
- [ ] Espai lliure: _____ GB (mínim 10)
- [ ] Disc: HDD / SSD

**Sistema operatiu**
- [ ] SO: Windows ___ / macOS ___ / Linux _____
- [ ] Terminal: PowerShell / zsh / bash
- [ ] Permisos: Administrador / sudo

**Eines actuals (si n'hi ha)**
- [ ] Node.js: _____ (`node --version`; mòdul: 24.15.0+ dins 24.x)
- [ ] npm: _____ (`npm --version`; inclòs amb Node.js 24)
- [ ] Angular CLI: _____ (`ng version`; mòdul: 22.x)
- [ ] VS Code: _____ (`code --version`)
- [ ] Git: _____ (`git --version`)

**Accés a Internet**
- [ ] Connexió estable
- [ ] Proxy (si escau): _____

*Observacions / Notes sobre el meu sistema / Dubtes per resoldre*

- **Configuració Git i GitHub**

```bash
# Configuració global
git config --global user.name "hejimenezcr"
git config --global user.email "h_jimenezcruz@hotmail.com"

# Verificar configuració
git config --global --list
```

- **Crear repositori remot de Gestor d'usuaris**

Dins de l'aplicatiu web GitHub i enregistrat anirem a crear un nou repositori:
1. Cliqueu **New repository** (*botó verd dalt a la dreta*)
2. **Repository name**: *ioc-angular-gestor-usuario-hector-jimenez*
3. **Description**: "*Aquest repositori conté un sistema de gestió d'usuaris dissenyat per administrar el registre, l'autenticació i el control de rols de manera eficient.*"
4. Deixeu **Public** seleccionat
5. **NO marqueu** "*Add a README file*" (ja el teniu)
6. Cliqueu **Create repository**

- **Comades de GitHub per el repositori remot**

Una vegada creat el repositori, la plataforma ens proporcionarà un conjunt de comandes per a la seva gestió. Aquestes ens permetran pujar o baixar canvis, seleccionar la branca de treball i realitzar els commits corresponents.

```bash
echo "# ioc-angular-gestor-usuario-hector-jimenez" >> README.md 
git init 
git add README.md 
git commit -m "first commit" 
git branch -M main 
git remote add origin https://github.com/hejimenezcr/ioc-angular-gestor-usuario-hector-jimenez.git
git push -u origin main
```

- **Per clonar el repositori i executar el projecte**

```bash
git clone https://github.com/hejimenezcr/ioc-angular-gestor-usuario-hector-jimenez.git
```

Un cop arribats a aquest punt, ja podem crear el projecte Angular. Per fer-ho, ens desplaçarem a la carpeta on tenim allotjat el repositori per tal d'executar-hi les comandes necessàries.

```bash
cd C:\ZPublico\Repositorios_GitHub\ioc-angular-gestor-usuario-hector-jimenez
```

### 4.1. Branch ra1-setup

Crea projecte Angular complet

```bash
ng new ioc-angular-gestor-usuario-hector-jimenez --routing --style=scss --ssr=false --standalone=true --file-name-style-guide=2016 --skip-git=true --package-manager=npm
```

Ens crearà diferents fitxes que entre ells:

```bash
CREATE ioc-angular-gestor-usuario-hector-jimenez/README.md
CREATE ioc-angular-gestor-usuario-hector-jimenez/angular.json
CREATE ioc-angular-gestor-usuario-hector-jimenez/package.json
CREATE ioc-angular-gestor-usuario-hector-jimenez/tsconfig.json
```

En instal·lar el mòdul NPM el repositori Git no pujarà el seu contingut, en el cas que vulguem que sí que pugi s'ha de crear un fitxer i modificar el seu contingut, pera que ho faci bé sense deixar-se res.

```bash
# Nom del fitxer
.gitignore
```

Entrarem dins del projecte d'Angular.

```bash
cd C:\ZPublico\Repositorios_GitHub\ioc-angular-gestor-usuario-hector-jimenez
```

Instal·larem les dependències NPM.

```bash
npm install
```

Inicia el servidor de desenvolupament:
```bash
ng serve --open
```

L'aplicació s'obrirà automàticament a `http://localhost:4200` amb suport de recàrrega en directe (Hot Reload).

Quan executam la comanda, ens demana si volem utilitzar el navegador que tenim predefinit. Si li diem que sí, s'obrirà el navegador de forma automàtica. Tot canvi que realitzem als fitxers de configuració es reflectirà de forma automàtica.

Quan vulguem tancar el servei, haurem d'anar al terminal, prémer `Ctrl + C` i es tancarà."

Continuarem configurant i preparant l'estructura del projecte, ara crearem carpetes preparatòries.

```bash
# Ubicacó del projecte
cd C:\ZPublico\Repositorios_GitHub\ioc-angular-gestor-usuario-hector-jimenez\ioc-angular-gestor-usuario-hector-jimenez


# Windows PowerShell
Set-Location src\app
New-Item -ItemType Directory -Name components
New-Item -ItemType Directory -Name services
New-Item -ItemType Directory -Name models
New-Item -ItemType Directory -Name pages
Set-Location ..\..

# Linux/macOS/Git Bash
cd src/app
mkdir components services models pages
cd ../..
```

Git no versiona carpetes buides. Perquè les quatre carpetes quedin registrades al repositori, afegiu-hi un fitxer .gitkeep:

```bash
# Windows PowerShell (des de l'arrel del projecte)
New-Item src\app\components\.gitkeep
New-Item src\app\services\.gitkeep
New-Item src\app\models\.gitkeep
New-Item src\app\pages\.gitkeep

# Linux/macOS/Git Bash (des de l'arrel del projecte)
touch src/app/components/.gitkeep
touch src/app/services/.gitkeep
touch src/app/models/.gitkeep
touch src/app/pages/.gitkeep
```

Un únic commit a main amb el missatge indicat. Comproveu amb `git show --stat` HEAD que hi apareixen els quatre fitxers .gitkeep.

```bash
git log --oneline --decorate --all --graph
```

Crear les branques del mòdul

```bash
git branch ra1-setup
git branch ra2-components
git branch ra3-serveis
git branch ra4-navegacio
git branch
```

Pujares les branques creades localment al remot.

```bash
git push -u origin main
git push -u origin ra1-setup
git push -u origin ra2-components
git push -u origin ra3-serveis
git push -u origin ra4-navegacio

```

Ho podrem verificar de la següent manera.

```bash
git branch -a
git log --oneline --decorate --all --graph
```

Ens situarem en la branca ra1-setup

```bash
git switch ra1-setup
git status
git branch --show-current   # ha de respondre: ra1-setup
```

Una vegada dintre iniciarem el servei de l'Angular desde branch ra1-setup.

```bash
ng serve --open
```

Sen aturar el servidor. Obrim `src/app/app.component.ts` i afegim una propietat pública amb el nom de la vostra aplicació (el que heu triat com a [nom-app]; a l'exemple, un catàleg). De moment conserveu la propietat title generam, perquè la plantilla actual encara la fa servir:

```bash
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
  public nomAplicacio = 'Catàleg d\'Elements';   // substituïu-ho pel nom de la vostra aplicació
}

```

Obrim `src/app/app.component.html`, esborrem tot el contingut generat i substituïu-lo per una pàgina inicial pròpia amb un títol, un paràgraf de presentació, una targeta de dades i un aside. Cal conservar el `<router-outlet />` perquè el projecte té routing activat:

```html
<main class="app-shell">
  <section class="intro">
    <h1>{{ Gestior Usuaris }}</h1>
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

Obriu `src/app/app.component.scss`, esborrem tot el contingut generat i substituïu-lo

```bash
.app-shell {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 48rem;
  margin: 2rem auto;
  font-family: system-ui, sans-serif;
}

h1 {
  color: #1976d2;
}

.project-card {
  padding: 1rem;
  border: 1px solid #b7c7d9;
  border-radius: 0.5rem;
}

.note {
  padding: 1rem;
  background: #eef5ff;
  border-left: 4px solid #1976d2;
}
```
Una vegada acabat les modificacions executarem les següents comandes en la branca que pertoca.

```bash
git add .
git commit -m "cometario"

# En la branca que estem
git push -u origin ra1-setup

git log --oneline --decorate --all --graph

```

### 4.2. Branch ra2-components

Crearem el model per poder finirem la interficie del aplicartiu

```bash
# Crear model de dades
# es Creat src/app/models/usuari.model.ts
ng generate interface models/usuari --type=model
```

Estructura del Fitxer

```bash
// Define los roles o categorias posibles para un usuario
export type RolUsuari = 'Administrador' | 'Desenvolupador' | 'Dissenyador' | 'Gestor' | 'Analista' | 'Tots';

// Interfaz principal que representa la estructura de un usuario en el sistema
export interface Usuari {
  id: number;                          // Identificador unico
  nom: string;                         // Nombre completo del usuario
  email: string;                       // Correo electronico
  rol: RolUsuari;                      // Rol / Categoria dentro del sistema
  dataAlta: string;                    // Fecha de alta ISO 8601 para aplicar Pipes de fecha
  puntuacio: number;                   // Campo numerico relevante (puntuacion/nivel)
  destacat?: boolean;                  // Campo booleano opcional para usuarios destacados
  actiu?: boolean;                     // Estado de la cuenta
  descripcio?: string;                 // Biografia o descripcion breve
}

export type EstatLlista = 'carregant' | 'buit' | 'error' | 'disponible';
```

Crearem la base de dades al directori `mocks`i tindre un llista predifinida

```bash
# src/app/mocks/dades-usuaris.mock.ts
import { Usuari } from '../models/usuari.model';

// Coleccion de datos ficticios
export const USUARIS_MOCK: Usuari[] = [
  { id: 1, nom: 'Héctor Jiménez', email: 'hector@example.com', rol: 'Administrador', dataAlta: '2026-01-15', puntuacio: 98, destacat: true, actiu: true, descripcio: 'Administrador principal del sistema de gestió.' },
  { id: 2, nom: 'Laura Gómez', email: 'laura.gomez@example.com', rol: 'Desenvolupador', dataAlta: '2026-02-01', puntuacio: 85, destacat: false, actiu: true, descripcio: 'Especialista en frontend amb Angular i TypeScript.' },
  { id: 3, nom: 'Marc Vila', email: 'marc.vila@example.com', rol: 'Dissenyador', dataAlta: '2026-02-10', puntuacio: 90, destacat: true, actiu: true, descripcio: 'Dissenyador d UI/UX centrat en accessibilitat web.' },
  { id: 4, nom: 'Anna Soler', email: 'anna.soler@example.com', rol: 'Gestor', dataAlta: '2026-03-05', puntuacio: 78, destacat: false, actiu: true, descripcio: 'Gestora de projectes de desenvolupament de software.' },
  { id: 5, nom: 'Jordi Serra', email: 'jordi.serra@example.com', rol: 'Analista', dataAlta: '2026-03-12', puntuacio: 92, destacat: true, actiu: true, descripcio: 'Analista de dades i requisits de seguretat.' },
  { id: 6, nom: 'Marta Roca', email: 'marta.roca@example.com', rol: 'Desenvolupador', dataAlta: '2026-04-02', puntuacio: 88, destacat: false, actiu: true, descripcio: 'Desenvolupadora backend i gestió de bases de dades.' },
  { id: 7, nom: 'Pau Claris', email: 'pau.claris@example.com', rol: 'Gestor', dataAlta: '2026-04-20', puntuacio: 70, destacat: false, actiu: false, descripcio: 'Coordinador d operacions i logística interna.' },
  { id: 8, nom: 'Elena Noguera', email: 'elena.noguera@example.com', rol: 'Dissenyador', dataAlta: '2026-05-11', puntuacio: 95, destacat: true, actiu: true, descripcio: 'Especialista en sistemes de disseny i maquetació CSS.' },
  { id: 9, nom: 'Sergi Vidal', email: 'sergi.vidal@example.com', rol: 'Analista', dataAlta: '2026-05-25', puntuacio: 82, destacat: false, actiu: true, descripcio: 'Analista de sistemes en la línia de ciberseguretat.' },
  { id: 10, nom: 'Clara Martí', email: 'clara.marti@example.com', rol: 'Administrador', dataAlta: '2026-06-01', puntuacio: 91, destacat: true, actiu: true, descripcio: 'Supervisora d accessos i auditoria d usuaris.' }
];
```

* Crearem els diferents components per poder gestionar l'aplicatiu

Crearem el component Estiqueta Rol

```bash
# Crear component d'etiqueta rol
ng generate component components/etiqueta-rol --add-type-to-class-name
```

Editarem els diferentes fitjer por el component.

```bash
# Editar el fichero src/app/components/etiqueta-rol/etiqueta-rol.component.ts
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
  // Entrades del component pare amb validació obligatòria
  @Input({ required: true }) rol!: RolUsuari;
  @Input() destacat = false;
}
```

```html
# Editar el fichero src/app/components/etiqueta-rol/etiqueta-rol.component.html
<span class="etiqueta-rol" [class.destacat]="destacat">
    {{ rol }}
    @if (destacat) {
        ★ <span class="visually-hidden">(Usuari destacat)</span>
    }
</span>
```

```bash
# Editar el fichero src/app/components/etiqueta-rol/etiqueta-rol.component.scss
.etiqueta-rol {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
    background-color: #e0f2fe;
    color: #0369a1;
    font-size: 0.8rem;
    font-weight: 600;
}

.etiqueta-rol.destacat {
    background-color: #fef3c7;
    color: #b45309;
}

.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
}
```

Crearem el component Tarjeta Usuari


```bash
# Crear component tarjeta Usuari
ng generate component components/targeta-usuari --add-type-to-class-name
```

Editarem els diferentes fitjer por el component.

```bash
# Editar el fichero src/app/components/targeta-usuari/targeta-usuari.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Usuari } from '../../models/usuari.model';
import { EtiquetaRolComponent } from '../etiqueta-rol/etiqueta-rol.component';

@Component({
  selector: 'app-targeta-usuari',
  standalone: true,
  imports: [DatePipe, EtiquetaRolComponent],
  styleUrl: './targeta-usuari.component.scss',
  templateUrl: './targeta-usuari.component.html'
})
export class TargetaUsuariComponent {
  @Input({ required: true }) usuari!: Usuari;
  @Input() seleccionat = false;
  @Output() selecciona = new EventEmitter<Usuari>();

  // Notifica la selección del usuario hacia el componente padre
  notificaSeleccio(): void {
    this.selecciona.emit(this.usuari);
  }
}
```

```html
# Editar el fichero src/app/components/targeta-usuari/targeta-usuari.component.html
<article class="targeta-usuari" [class.seleccionat]="seleccionat">
  <header class="capcalera-targeta">
    <app-etiqueta-rol [rol]="usuari.rol" [destacat]="usuari.destacat ?? false" />
    <time [attr.datetime]="usuari.dataAlta">
      Alta: {{ usuari.dataAlta | date:'dd/MM/yyyy' }}
    </time>
  </header>

  <h3>{{ usuari.nom }}</h3>
  <p class="email">{{ usuari.email }}</p>
  <p class="puntuacio">Puntuació: <strong>{{ usuari.puntuacio }}/100</strong></p>

  <button type="button" (click)="notificaSeleccio()" [attr.aria-label]="'Veure el detall de ' + usuari.nom">
    Veure Detall
  </button>
</article>
```

```bash
# Editar el fichero src/app/components/targeta-usuari/targeta-usuari.component.scss
.targeta-usuari {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.25rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  background-color: #ffffff;
  transition: box-shadow 0.2s, border-color 0.2s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  &.seleccionat {
    border-color: #2563eb;
    background-color: #f0f9ff;
  }

  h3 {
    margin: 0;
    font-size: 1.2rem;
    color: #1f2937;
  }

  .email {
    color: #6b7280;
    font-size: 0.9rem;
    margin: 0;
  }

  .puntuacio {
    font-size: 0.95rem;
    color: #374151;
    margin: 0;
  }

  button {
    align-self: flex-start;
    margin-top: auto;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 6px;
    background-color: #2563eb;
    color: #ffffff;
    cursor: pointer;
    font-weight: 600;

    &:focus-visible {
      outline: 3px solid #f59e0b;
      outline-offset: 2px;
    }
  }
}

.capcalera-targeta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
  color: #6b7280;
}
```

Crearem el component Barra de Filtres de Usuaris

```bash
# Crear component barra-filtres-usuari
ng generate component components/barra-filtres-usuari --add-type-to-class-name
```

Editarem els diferentes fitjer por el component.

```bash
# Editar el fichero src/app/components/barra-filtres-usuari/barra-filtres-usuari.component.ts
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

  // Emite los filtros al componete padre
  aplicaFiltres(): void {
    this.filtresCanviats.emit({ ...this.filtres });
  }

  // Restablece el formulario y notifica al padre
  restableixFiltres(): void {
    this.filtres = { text: '', rol: 'Tots' };
    this.aplicaFiltres();
  }
}
```

```html
# Editar el fichero src/app/components/barra-filtres-usuari/barra-filtres-usuari.component.html
<!-- Formulari de filtros basado en FormsModule i [(ngModel)] -->
<form class="filtres-form" #formulariFiltres="ngForm" (ngSubmit)="aplicaFiltres()" aria-label="Filtres de cerca d'usuaris">
    <div class="camp">
        <label for="text-cerca">Cerca per nom o email</label>
        <input id="text-cerca" name="text" type="search" [(ngModel)]="filtres.text" #campText="ngModel" minlength="3" placeholder="Mínim 3 caràcters (opcional)" aria-describedby="text-ajuda text-error"/>
        
        <span id="text-ajuda" class="text-ajuda">
            Si escriviu un text, ha de tenir com a mínim 3 caràcters.
        </span>
        
        <!-- Messatje de error visible si la longitud no comple la regla -->
        @if (campText.invalid && (campText.dirty || campText.touched)) {
            <strong id="text-error" class="text-error" role="alert">
                La cerca ha de tenir 3 caràcters com a mínim.
            </strong>
        }
    </div>
    
    <div class="camp">
        <label for="select-rol">Filtrar per Rol</label>
        <select id="select-rol" name="rol" [(ngModel)]="filtres.rol">
            @for (r of llistaRols; track r) {
                <option [ngValue]="r">{{ r }}</option>
            }
        </select>
    </div>
    
    <div class="accions">
        <!-- Boto deshabilitadp si el formulario es invalido -->
        <button type="submit" [disabled]="formulariFiltres.invalid">
            Aplicar Filtres
        </button>
        
        <button type="button" class="btn-secundari" (click)="restableixFiltres()">
            Restablir
        </button>
    </div>
</form>
```

```bash
# Editar el fichero src/app/components/barra-filtres-usuari/barra-filtres-usuari.component.scss
.filtres-form {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: flex-end;
    padding: 1.25rem;
    background-color: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    margin-bottom: 1.5rem;
}

.camp {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    flex: 1;
    min-width: 220px;
    
    label {
        font-weight: 600;
        font-size: 0.9rem;
        color: #334155;
    }
    
    input, select {
        padding: 0.6rem;
        border: 2px solid #cbd5e1;
        border-radius: 6px;
        font-size: 0.95rem;
        
        &:focus-visible {
            outline: 3px solid #f59e0b;
            outline-offset: 2px;
        }
    }
}

.text-ajuda {
    font-size: 0.8rem;
    color: #64748b;
}

.text-error {
    font-size: 0.85rem;
    color: #dc2626;
    margin-top: 0.2rem;
}

.accions {
    display: flex;
    gap: 0.5rem;
    
    button {
        padding: 0.65rem 1.2rem;
        border: none;
        border-radius: 6px;
        background-color: #2563eb;
        color: white;
        font-weight: 600;
        cursor: pointer;
        
        &:disabled {
            background-color: #94a3b8;
            cursor: not-allowed;
        }
        
        &.btn-secundari {
            background-color: #e2e8f0;
            color: #1e293b;
        }
    }
}
```

Crearem el component Llista Usuaris

```bash
# Crear component llista-usuaris
ng generate component components/llista-usuaris --add-type-to-class-name
```

Editarem els diferentes fitjer por el component.


```bash
# Editar el fichero src/app/components/llista-usuaris/llista-usuaris.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Usuari } from '../../models/usuari.model';
import { TargetaUsuariComponent } from '../targeta-usuari/targeta-usuari.component';

@Component({
  selector: 'app-llista-usuaris',
  standalone: true,
  imports: [TargetaUsuariComponent],
  styleUrl: './llista-usuaris.component.scss',
  templateUrl: './llista-usuaris.component.html',
})
export class LlistaUsuarisComponent {
  @Input({ required: true }) usuaris: Usuari[] = [];
  @Input() usuariSeleccionatId?: number;
  @Output() selecciona = new EventEmitter<Usuari>();

  propagaSeleccio(usuari: Usuari): void {
    this.selecciona.emit(usuari);
  }
}
```

```html
# Editar el fichero src/app/components/llista-usuaris/llista-usuaris.component.html
<!-- Grid de usuarios con control de flujo de Angular 22 -->
<section class="graella-usuaris" aria-label="Llistat d'usuaris enregistrats">
    @for (usuari of usuaris; track usuari.id) {
        <app-targeta-usuari
        [usuari]="usuari"
        [seleccionat]="usuari.id === usuariSeleccionatId"
        (selecciona)="propagaSeleccio($event)"/>
    } @empty {
        <p class="sense-resultats" role="status">No s'ha trobat cap usuari amb aquests criteris.</p>
    }
</section>
```

```bash
# Editar el fichero src/app/components/llista-usuaris/llista-usuaris.component.scss
.graella-usuaris {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
}

.sense-resultats {
    grid-column: 1 / -1;
    padding: 3rem;
    text-align: center;
    color: #64748b;
    font-size: 1.1rem;
}
```

Crearem el component Detall Usuaris

```bash
# Crear component detall-usuari
ng generate component components/detall-usuari --add-type-to-class-name
```

Editarem els diferentes fitjer por el component.


```bash
# Editar el fichero src/app/components/detall-usuari/detall-usuari.component.ts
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

```html
# Editar el fichero src/app/components/detall-usuari/detall-usuari.component.html
<aside class="panell-detall" aria-live="polite" aria-label="Detall de l'usuari seleccionat">
  <h2>Panell de Detall</h2>

  @if (usuari) {
    <div class="contingut-detall">
      <header class="capcalera-detall">
        <h3>{{ usuari.nom }}</h3>
        <app-etiqueta-rol [rol]="usuari.rol" [destacat]="usuari.destacat ?? false" />
      </header>

      <ul class="llista-detalls">
        <li><strong>Email:</strong> {{ usuari.email }}</li>
        <li><strong>Rol:</strong> {{ usuari.rol }}</li>
        <li><strong>Data d'alta:</strong> {{ usuari.dataAlta | date:'dd/MM/yyyy' }}</li>
        <li><strong>Puntuació:</strong> {{ usuari.puntuacio }}/100</li>
        <li><strong>Estat del compte:</strong> {{ usuari.actiu ? 'Actiu' : 'Inactiu' }}</li>
      </ul>

      @if (usuari.descripcio) {
        <div class="descripcio-seccio">
          <strong>Biografia / Descripció:</strong>
          <p>{{ usuari.descripcio }}</p>
        </div>
      }

      <button type="button" class="boto-tancar" (click)="onTancar()">
        Tanca el detall
      </button>
    </div>
  } @else {
    <p class="missatge-indicacio">Seleccioneu un usuari de la llista per veure el seu detall complet.</p>
  }
</aside>
```

```bash
# Editar el fichero src/app/components/detall-usuari/detall-usuari.component.scss
.panell-detall {
  position: sticky;
  top: 1rem;
  align-self: start;
  padding: 1.25rem;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  h2 {
    margin-top: 0;
    color: #1e293b;
    font-size: 1.25rem;
  }
}

.capcalera-detall {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;

  h3 {
    margin: 0;
    color: #0f172a;
    font-size: 1.1rem;
  }
}

.llista-detalls {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;

  li {
    margin-bottom: 0.5rem;
    color: #334155;
    font-size: 0.95rem;
  }
}

.descripcio-seccio {
  margin-bottom: 1.25rem;
  color: #475569;
  font-size: 0.9rem;

  p {
    margin: 0.25rem 0 0 0;
  }
}

.boto-tancar {
  padding: 0.5rem 1rem;
  background-color: #dc2626;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #b91c1c;
  }

  &:focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 2px;
  }
}

.missatge-indicacio {
  color: #64748b;
  font-size: 0.95rem;
}
```

dsadasdds

Editarem el Fitxer principal per a aplicar les funcionalitats de l'aplicatiu `app.component.ts`.

```bash
# Editar el fichero src/app/app.component.ts
import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DatePipe } from '@angular/common';

// Imports de componentes de usuario
import { TargetaUsuariComponent } from './components/targeta-usuari/targeta-usuari.component';
import { BarraFiltresUsuariComponent, FiltresUsuari } from './components/barra-filtres-usuari/barra-filtres-usuari.component';
import { LlistaUsuarisComponent } from './components/llista-usuaris/llista-usuaris.component';
import { DetallUsuariComponent } from './components/detall-usuari/detall-usuari.component';

// Imports de modelos y datos ficticios
import { USUARIS_MOCK } from './mocks/dades-usuaris.mock';
import { Usuari, EstatLlista } from './models/usuari.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    DatePipe,
    BarraFiltresUsuariComponent,
    LlistaUsuarisComponent,
    TargetaUsuariComponent,
    DetallUsuariComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class App implements OnInit {
  // Estado de la interfaz mediante Signals de Angular
  estat = signal<EstatLlista>('carregant');
  
  usuaris: Usuari[] = [];
  usuarisFiltrats: Usuari[] = [];
  usuariSeleccionat: Usuari | undefined = undefined;
  filtresActuals: FiltresUsuari = { text: '', rol: 'Tots' };

  ngOnInit(): void {
    this.carregarDades();
  }

  // Carga asíncrona simulada de datos mock
  carregarDades(): void {
    this.estat.set('carregant');
    setTimeout(() => {
      this.usuaris = USUARIS_MOCK;
      this.usuarisFiltrats = USUARIS_MOCK;
      this.estat.set(USUARIS_MOCK.length > 0 ? 'disponible' : 'buit');
    }, 800);
  }

  // Filtro combinado de búsqueda por texto (nombre/email) y rol
  actualitzaFiltres(filtres: FiltresUsuari): void {
    this.filtresActuals = filtres;
    const cerca = filtres.text.trim().toLowerCase();

    this.usuarisFiltrats = this.usuaris.filter(u => {
      const coincideixRol = filtres.rol === 'Tots' || u.rol === filtres.rol;
      const coincideixText = cerca === '' || 
        u.nom.toLowerCase().includes(cerca) || 
        u.email.toLowerCase().includes(cerca);
      return coincideixRol && coincideixText;
    });

    if (this.usuariSeleccionat && !this.usuarisFiltrats.includes(this.usuariSeleccionat)) {
      this.usuariSeleccionat = undefined;
    }
  }

  seleccionaUsuari(usuari: Usuari): void {
    this.usuariSeleccionat = usuari;
  }

  tancaDetall(): void {
    this.usuariSeleccionat = undefined;
  }
}
```

Estructura de componentes creats

Editarem el Fitxer principal per a aplicar les visualitzacions de l'aplicatiu `app.component.html`.

```html
# Editar el fichero src/app/app.component.html
<!-- Enllaç de salt directament al contingut principal per a accessibilitat -->
<a href="#contingut-principal" class="skip-link">Saltar al contingut principal</a>

<header class="capcalera-principal">
  <h1>Gestor d'Usuaris</h1>
  <p>Sistema de gestió de perfils, rols i permisos</p>
</header>

<main id="contingut-principal" class="layout-principal">
  <!-- Zona de Filtres de Cerca -->
  <section class="zona-filtres" aria-label="Filtres del catàleg d'usuaris">
    <app-barra-filtres-usuari (filtresCanviats)="actualitzaFiltres($event)" />
  </section>

  <!-- Control de Flux i Estats de la Interfície -->
  @if (estat() === 'carregant') {
    <section class="estat-carregant" aria-live="polite" aria-busy="true">
      <div class="spinner" aria-hidden="true"></div>
      <p>Carregant dades dels usuaris...</p>
    </section>
  } @else {
    <section class="resultats" aria-label="Resultats de la cerca">
      <h2>
        Llistat d'Usuaris
        <!-- Comptador dinàmic de resultats -->
        <span class="comptador" aria-live="polite">
          {{ usuarisFiltrats.length }} de {{ usuaris.length }}
        </span>
      </h2>

      @if (filtresActuals.text || filtresActuals.rol !== 'Tots') {
        <p class="info-filtres">
          Filtres actius:
          @if (filtresActuals.text) { text «{{ filtresActuals.text }}» }
          @if (filtresActuals.rol !== 'Tots') { rol «{{ filtresActuals.rol }}» }
        </p>
      }

      @if (usuarisFiltrats.length > 0) {
        <app-llista-usuaris
          [usuaris]="usuarisFiltrats"
          [usuariSeleccionatId]="usuariSeleccionat?.id"
          (selecciona)="seleccionaUsuari($event)"
        />
      } @else {
        <div class="missatge-buit" role="status">
          <p>No s'ha trobat cap usuari que coincideixi amb els filtres.</p>
        </div>
      }
    </section>
  }

  <!-- Panell de Detall de l'Usuari Seleccionat -->
  <aside class="panell-detall" aria-live="polite" aria-label="Detall de l'usuari seleccionat">
    <h2>Detall de l'Usuari</h2>

    @if (usuariSeleccionat) {
      <div class="contingut-detall">
        <h3>{{ usuariSeleccionat.nom }}</h3>
        <p><strong>Email:</strong> {{ usuariSeleccionat.email }}</p>
        <p><strong>Rol:</strong> {{ usuariSeleccionat.rol }}</p>
        <p><strong>Data d'alta:</strong> {{ usuariSeleccionat.dataAlta | date:'dd/MM/yyyy' }}</p>
        <p><strong>Puntuació:</strong> {{ usuariSeleccionat.puntuacio }}/100</p>
        <p><strong>Estat:</strong> {{ usuariSeleccionat.actiu ? 'Actiu' : 'Inactiu' }}</p>
        <p><strong>Biografia:</strong> {{ usuariSeleccionat.descripcio }}</p>
        <button type="button" (click)="tancaDetall()">Tanca el detall</button>
      </div>
    } @else {
      <p>Seleccioneu un usuari de la llista per veure el seu detall complet.</p>
    }
  </aside>
</main>

<router-outlet />
```

Editarem el Fitxer principal per a aplicar els estils de l'aplicatiu `app.component.scss`.

```bash
# Editar el fichero src/app/app.component.scss
.app-shell {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 48rem;
  margin: 2rem auto;
  font-family: system-ui, sans-serif;
}

h1 {
  color: #1976d2;
}

.project-card {
  padding: 1rem;
  border: 1px solid #b7c7d9;
  border-radius: 0.5rem;
}

.note {
  padding: 1rem;
  background: #eef5ff;
  border-left: 4px solid #1976d2;
}


/* Skip Link de accessibilidad */
.skip-link {
  position: absolute;
  top: -40px;
  left: 10px;
  background: #2563eb;
  color: white;
  padding: 8px 16px;
  z-index: 100;
  text-decoration: none;
  border-radius: 4px;
  &:focus {
    top: 10px;
  }
}

.capcalera-principal {
  text-align: center;
  padding: 2rem 1rem 1rem;
  h1 { color: #1e293b; margin: 0 0 0.5rem; }
  p { color: #64748b; margin: 0; }
}

/* Layout dividido en columna principal y panel de detalle (CSS Grid) */
.layout-principal {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem 2rem;
}

.zona-filtres {
  grid-column: 1 / -1;
}

.panell-detall {
  position: sticky;
  top: 1rem;
  align-self: start;
  padding: 1.25rem;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  
  button {
    margin-top: 1rem;
    padding: 0.5rem 1rem;
    background: #ef4444;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
}

.comptador {
  margin-left: 0.5rem;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background-color: #dbeafe;
  color: #1e40af;
  font-size: 0.9rem;
}

.spinner {
  width: 40px;
  height: 40px;
  margin: 2rem auto;
  border: 4px solid #cbd5e1;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: gir 0.8s linear infinite;
}

@keyframes gir {
  to { transform: rotate(360deg); }
}

/* Layout Responsive para pantallas pequenas */
@media (max-width: 850px) {
  .layout-principal {
    grid-template-columns: 1fr;
  }
  .panell-detall {
    position: static;
  }
}
```

Iniciarem el servei per poder visualitzar el funcionament de l'aplicatiu.

```bash
ng serve --open
```

Pujar-lo a GIT les actualitzacions fetes al repositori


```bash
#iniciar el GIT
git init

# cambiar a branca ra2-components
git switch ra2-components
git status
```

Pujares les branques creades localment al remot.

```bash
git add .
git commit -m "Pujar les noves funcions de l'aplicatiu"
git push -u origin ra2-components
git push -u origin ra3-serveis
git push -u origin ra4-navegacio
# entoria tendira que ir en la resta de  ramas ya que es una continuacion
```

Ho podrem verificar de la següent manera.

```bash
git branch -a
git log --oneline --decorate --max-count=5
```

### 4.3. Branch ra3-serveis

1. Crearem el fitxer `usuaris.json`, per substituir el fitxer de dades mock.

```bash
# tools/api/usuaris.json
{
  "usuaris": [
    { "id": "usr-001", "nom": "Hector Jimenez", "email": "hector@example.com", "rol": "Administrador", "dataAlta": "2026-01-15", "puntuacio": 98, "destacat": true, "actiu": true, "descripcio": "Administrador principal del sistema." },
    { "id": "usr-002", "nom": "Laura Gómez", "email": "laura.gomez@example.com", "rol": "Desenvolupador", "dataAlta": "2026-02-01", "puntuacio": 85, "destacat": false, "actiu": true, "descripcio": "Frontend Angular." },
    { "id": "usr-003", "nom": "Marc Vila", "email": "marc.vila@example.com", "rol": "Dissenyador", "dataAlta": "2026-02-10", "puntuacio": 90, "destacat": true, "actiu": true, "descripcio": "Disseny UI/UX i accessibilitat." },
    { "id": "usr-004", "nom": "Anna Soler", "email": "anna.soler@example.com", "rol": "Gestor", "dataAlta": "2026-03-05", "puntuacio": 78, "destacat": false, "actiu": true, "descripcio": "Gestora de projectes." },
    { "id": "usr-005", "nom": "Jordi Serra", "email": "jordi.serra@example.com", "rol": "Analista", "dataAlta": "2026-03-12", "puntuacio": 92, "destacat": true, "actiu": true, "descripcio": "Analista de dades." },
    { "id": "usr-006", "nom": "Marta Roca", "email": "marta.roca@example.com", "rol": "Desenvolupador", "dataAlta": "2026-04-02", "puntuacio": 88, "destacat": false, "actiu": true, "descripcio": "Desenvolupadora Backend." },
    { "id": "usr-007", "nom": "Pau Claris", "email": "pau.claris@example.com", "rol": "Gestor", "dataAlta": "2026-04-20", "puntuacio": 70, "destacat": false, "actiu": false, "descripcio": "Coordinador d'operacions." },
    { "id": "usr-008", "nom": "Elena Noguera", "email": "elena.noguera@example.com", "rol": "Dissenyador", "dataAlta": "2026-05-11", "puntuacio": 95, "destacat": true, "actiu": true, "descripcio": "Especialista CSS." },
    { "id": "usr-009", "nom": "Sergi Vidal", "email": "sergi.vidal@example.com", "rol": "Analista", "dataAlta": "2026-05-25", "puntuacio": 82, "destacat": false, "actiu": true, "descripcio": "Ciberseguretat." },
    { "id": "usr-010", "nom": "Clara Martí", "email": "clara.marti@example.com", "rol": "Administrador", "dataAlta": "2026-06-01", "puntuacio": 91, "destacat": true, "actiu": true, "descripcio": "Supervisora d'accessos." }
  ],
  "emailsExistents": [
    "hector@example.com",
    "laura.gomez@example.com",
    "admin@example.com"
  ]
}
```

2. Crearem el fitxer `environment.ts`, per poder verificar el correcte funcionament.

```bash
# src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:4301'
};
```

3. Modificarem el fitxer `usuari.model.ts`, per poder tindre el Model d'API.

```bash
# src/app/models/usuari.model.ts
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

4. Crearem el fitxer `usuari.adaptador.ts`, per poder tindre un control de les accions.

```bash
# src/app/adaptadors/usuari.adaptador.ts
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
    nom: (api.nom || api.name || 'Sense Nom').trim(),     // Normalització 1: trim() i fallback
    email: (api.email || '').trim().toLowerCase(),         // Normalització 2: minúscules
    rol: normalitzaRol(api.rol),                           // Normalització 3: traducció de rols
    dataAlta: api.dataAlta || new Date().toISOString().split('T')[0], // Normalització 4: data per defecte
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

5. Crearem el fitxer `comuns.validators.ts`, per poder els validadors personalitzats i asíncrons segons les necessitats.

```bash
# src/app/validacions/comuns.validators.ts
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function senseParaula(paraula: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const text = String(control.value || '').toLowerCase();
    return text.includes(paraula.toLowerCase()) ? { paraulaProhibida: { paraula } } : null;
  };
}
```

6. Crearem el fitxer `usuari.validators.ts`, per poder els validadors personalitzats i asíncrons segons les necessitats.

```bash
# src/app/validacions/usuari.validators.ts
import { AbstractControl, ValidationErrors, AsyncValidatorFn } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable, of, timer } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';

export function emailDisponible(http: HttpClient, apiUrl: string): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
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

7. Crearem el fitxer `index.ts`, per poder tindre les rutes dels fitxers d'on es guarden les validacions.

```bash
# src/app/validacions/index.ts
export * from './comuns.validators';
export * from './usuari.validators';
```

8. Crearem el fitxer `historial-cerques.service.ts`, per poder fer un Historial de cerques amb `localStorage`.

```bash
# src/app/services/historial-cerques.service.ts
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
    // Evita duplicats consecutius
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
    } catch (e) {
      console.error('Error llegint localStorage:', e);
      return [];
    }
  }

  private desarStorage(llista: string[]): void {
    try {
      localStorage.setItem(this.CLAU_STORAGE, JSON.stringify(llista));
    } catch (e) {
      console.error('Error guardant a localStorage:', e);
    }
  }
}
```

9. Crearem el fitxer `usuari.service.ts`, per poder fer ús de "Servei HTTP" amb `Signals` i `switchMap`.

```bash
# src/app/services/usuari.service.ts
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, Subject, of, timer } from 'rxjs';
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
    // Flux de cerca amb RxJS switchMap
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

10. Crearem el component `formulari-usuari`, per poder crear "Formulari reactiu d'alta" i el "cerca avançada".

```bash
# Subcomponent de formulari-usuari
ng generate component components/formulari-usuari --add-type-to-class-name
```

Modificarem el fitxer `formulari-usuari.component.ts`.

```bash
# src/app/components/formulari-usuari/formulari-usuari.component.ts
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

  // Formulari Reactiu amb Validació Síncrona i Asíncrona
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

11. Modificarem el fitxer `formulari-usuari.component.html`.

```html
# src/app/components/formulari-usuari/formulari-usuari.component.html
<section class="formulari-zona">
  <h2>Cerca Reactiva i Alta d'Usuaris</h2>

  <form [formGroup]="formulari" (ngSubmit)="executarCerca()" class="form-grid">
    <!-- Cerca -->
    <div class="camp">
      <label for="terme">Terme de cerca (mínim 3 caràcters):</label>
      <input id="terme" type="text" formControlName="terme" placeholder="Escriu nom o email..." />
      
      @if (formulari.controls.terme.errors?.['minlength']) {
        <span class="error" role="alert">Mínim 3 caràcters requerits.</span>
      }
      @if (formulari.controls.terme.errors?.['paraulaProhibida']) {
        <span class="error" role="alert">El terme no pot contenir "admin".</span>
      }
    </div>

    <button type="submit" [disabled]="formulari.controls.terme.invalid" class="btn-cerca">
      Cercar i Desar Historial
    </button>
  </form>

  <!-- Historial de Cerques (localStorage) -->
  @if (historialService.historial().length > 0) {
    <div class="historial">
      <p>Historial de cerques:</p>
      <div class="xips">
        @for (item of historialService.historial(); track item) {
          <button type="button" class="xip" (click)="reutilitzarCerca(item)">🔍 {{ item }}</button>
        }
        <button type="button" class="btn-netejar" (click)="historialService.netejar()">Buidar</button>
      </div>
    </div>
  }

  <hr />

  <!-- Alta amb Validació Asíncrona -->
  <h3>Nou Usuari (POST API)</h3>
  <div class="form-alta">
    <div class="camp">
      <label for="nomAlta">Nom Complet:</label>
      <input id="nomAlta" type="text" [formControl]="formulari.controls.nomAlta" />
    </div>

    <div class="camp">
      <label for="emailAlta">Email (Validació Asíncrona):</label>
      <input id="emailAlta" type="email" [formControl]="formulari.controls.emailAlta" />
      
      @if (formulari.controls.emailAlta.pending) {
        <span class="pending">⌛ Comprovant email a l'API...</span>
      }
      @if (formulari.controls.emailAlta.errors?.['emailDuplicat']) {
        <span class="error" role="alert">Aquest email ja està registrat a l'API!</span>
      }
    </div>

    <button type="button" (click)="crearNouUsuari()" [disabled]="formulari.invalid || enviant()" class="btn-alta">
      {{ enviant() ? 'Enviant...' : 'Crear Usuari' }}
    </button>
  </div>
</section>
```

12. Modificarem el fitxer `formulari-usuari.component.scss`.

```bash
# src/app/components/formulari-usuari/formulari-usuari.component.scss
.formulari-zona {
  padding: 1.5rem;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.camp {
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;

  label { font-weight: 600; margin-bottom: 0.25rem; }
  input { padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 4px; }
}

.error { color: #dc2626; font-size: 0.85rem; margin-top: 0.25rem; }
.pending { color: #2563eb; font-size: 0.85rem; }

.historial {
  margin-top: 1rem;
  .xips { display: flex; gap: 0.5rem; flex-wrap: wrap; }
  .xip { background: #e0f2fe; border: none; padding: 0.3rem 0.6rem; border-radius: 4px; cursor: pointer; }
  .btn-netejar { background: #fee2e2; color: #b91c1c; border: none; padding: 0.3rem 0.6rem; border-radius: 4px; cursor: pointer; }
}

.btn-cerca, .btn-alta {
  background: #2563eb; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 4px; cursor: pointer;
  &:disabled { background: #94a3b8; }
}
```

13. Modificarem el fitxer `app.component.ts`.

```bash
# src/app/app.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DatePipe } from '@angular/common';

import { BarraFiltresUsuariComponent, FiltresUsuari } from './components/barra-filtres-usuari/barra-filtres-usuari.component';
import { LlistaUsuarisComponent } from './components/llista-usuaris/llista-usuaris.component';
import { DetallUsuariComponent } from './components/detall-usuari/detall-usuari.component';
import { FormulariUsuariComponent } from './components/formulari-usuari/formulari-usuari.component';

import { Usuari } from './models/usuari.model';
import { UsuariService } from './services/usuari.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    DatePipe,
    BarraFiltresUsuariComponent,
    LlistaUsuarisComponent,
    DetallUsuariComponent,
    FormulariUsuariComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  readonly usuariService = inject(UsuariService);

  usuariSeleccionat: Usuari | undefined = undefined;
  filtresActuals: FiltresUsuari = { text: '', rol: 'Tots' };

  ngOnInit(): void {
    this.usuariService.carregarTot();
  }

  actualitzaFiltres(filtres: FiltresUsuari): void {
    this.filtresActuals = filtres;
    this.usuariService.cercar({ terme: filtres.text, rol: filtres.rol });
  }

  seleccionaUsuari(usuari: Usuari): void {
    this.usuariSeleccionat = usuari;
  }

  tancaDetall(): void {
    this.usuariSeleccionat = undefined;
  }
}
```

14. Modificarem el fitxer `app.component.html`.

```html
# src/app/app.component.html
<header class="capcalera-principal">
  <h1>Gestor d'Usuaris (EAC3 - RA3)</h1>
  <p>Sistema integrat amb HttpClient, RxJS switchMap, Signals i Formularis Reactius</p>
</header>

<main id="contingut-principal" class="layout-principal">
  <!-- BANNER D'ERROR I BOTÓ REINTENTAR -->
  @if (usuariService.estat().estat === 'error') {
    <section class="banner-error" role="alert" aria-live="assertive">
      <h2>❌ Error en la comunicació amb el servidor</h2>
      <p>{{ usuariService.estat().error }}</p>
      <button type="button" (click)="usuariService.reintentar()" class="btn-reintentar">
        🔄 Reintentar petició
      </button>
    </section>
  }

  <!-- FORMULARI REACTIU -->
  <section class="zona-filtres">
    <app-formulari-usuari />
    <app-barra-filtres-usuari (filtresCanviats)="actualitzaFiltres($event)" />
  </section>

  <!-- ESTAT CARREGANT -->
  @if (usuariService.estat().estat === 'carregant') {
    <section class="estat-carregant" role="status" aria-live="polite">
      <div class="spinner" aria-hidden="true"></div>
      <p>Carregant dades des de l'API REST...</p>
    </section>
  }

  <!-- ESTAT ÈXIT -->
  @if (usuariService.estat().estat === 'exit') {
    <section class="resultats">
      <h2>
        Llistat d'Usuaris
        <span class="comptador">{{ usuariService.estat().usuaris.length }} resultats</span>
      </h2>

      <app-llista-usuaris
        [usuaris]="usuariService.estat().usuaris"
        [usuariSeleccionatId]="usuariSeleccionat?.id"
        (selecciona)="seleccionaUsuari($event)"
      />
    </section>
  }

  <!-- PANELL DE DETALL -->
  <app-detall-usuari [usuari]="usuariSeleccionat" (tancar)="tancaDetall()" />
</main>
```

15. Modificarem el fitxer `app.component.scss`.

```bash
# src/app/app.component.scss
.capcalera-principal {
  text-align: center;
  padding: 2rem;
  h1 { color: #1e293b; margin: 0; }
  p { color: #64748b; }
}

.layout-principal {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

.banner-error {
  background-color: #fef2f2;
  border: 2px solid #ef4444;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  color: #991b1b;
  margin-bottom: 2rem;

  .btn-reintentar {
    background-color: #dc2626;
    color: white;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
  }
}

.spinner {
  width: 40px; height: 40px; margin: 2rem auto;
  border: 4px solid #cbd5e1; border-top-color: #2563eb;
  border-radius: 50%; animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }
```

16. Modificarem el fitxer `app.config.ts`, per poder fer ús de provideHttpClient haurem d'afegir la seva ubicació. 

```bash
# src/app/app.config.ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient() // Requisit per utilitzar HttpClient
  ]
};
```

17. Modificarem el fitxer `main.ts`, pel funcionament de l'aplicatiu i reconegui la nova importació del nom aplicatiu i el pugui importar.

```bash
# src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
```

18. Crearem el fitxer `models.md`, documentar les propietats i acciones que tindràs aquesta part.

```bash
# docs/models.md
# Amb comentatris...
# Models i Adaptadors (EAC3)

## Interfícies
# - `UsuariApiResponse`: Resposta crua de l'API REST.
# - `Usuari`: Model intern normalitzat.

## Taula de Mapatge
# | Camp API | Camp Intern | Transformació |
# |---|---|---|
# | `id` | `id` | String segur |
# | `nom` / `name` | `nom` | `trim()` i fallback |
# | `email` | `email` | `trim()` i minúscules |
# | `rol` | `rol` | Normalització a català |
# | `dataAlta` | `dataAlta` | Data ISO per defecte |
# | `puntuacio` | `puntuacio` | Conversió a número segur |
```

19. Crearem el fitxer `serveis.md`, documentar les propietats i acciones que tindràs aquesta part.

```bash
# docs/serveis.md
# Amb comentatris...
# Servei HTTP (UsuariService)

# - **GET /usuaris**: Carrega usuaris amb suport de `switchMap` per cerques reactives.
# - **POST /usuaris**: Crea un nou usuari i refresca la llista.
# - **Signals**: Exposa l'estat (`estat`) amb 4 fases (`inicial`, `carregant`, `exit`, `error`).
```

20. Crearem/Modificarem el fitxer `formularis.md`, documentar les propietats i acciones que tindràs aquesta part.

```bash
# docs/formularis.md
# Amb comentatris...
# Formularis i Historial (FormulariUsuariComponent)

# - **Validació Síncrona**: Longitud mínima i paraules prohibides (`senseParaula`).
# - **Validació Asíncrona**: `emailDisponible()` consulta `GET /emailsExistents` amb debounce.
# - **Historial**: Desat a `localStorage` amb gestió de duplicats i `try/catch`.
```

**Validar tot el Projecte**

Per poder fer ús l'API Mock `json-server` instal·larem amb la següent comanda.

```bash
npm install -D json-server
```

Obrirem el fitxer package.json (ubicat a l'arrel del projecte), busca la secció `"scripts": { ... }` afegirem una línia amb el paràmetre `"api"`.

```bash
"scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test",
    "api": "json-server --watch tools/api/usuaris.json --port 4301"
  },
```

Per provar les validacions asíncrones i la comunicació HTTP des del `ElementService` una de dues opcions per executar-ho.

```bash
npm run api
```

o

```bash
npx json-server --watch tools/api/usuaris.json --port 4301
```

D'aquesta manera podrà respondre des la [API](http://localhost:4301/usuaris)

Si és necessari actualitzarem els serveis del servidor.

```bash
npm install -g npm@12.2.2
```

Amb un altre terminal farem córrer l'aplicatiu.

```bash
ng serve --open
```

**Validació de les proves**

```bash
npm test
```

S'ha executat la suite de proves unitàries del projecte mitjançant l'entorn de proves d'Angular (Vitest). Els 7 fitxers de prova corresponents a l'aplicació principal (`AppComponent`) i a tots els components de la interfície (`BarraFiltresUsuariComponent`, `DetallUsuariComponent`, `EtiquetaRolComponent`, `FormulariUsuariComponent`, `LlistaUsuarisComponent` i `TargetaUsuariComponent`) s'han compilat i superat correctament (`7 passed`), verificant la correcta instanciació i renderització de cada component sense errors d'execució.

**Validació de compilació per a producció**

```bash
npm run build
```

S'ha executat la comanda `npm run build` per generar el paquet final de l'aplicació optimitzat per a producció (`dist/`). El compilador d'Angular i TypeScript ha processat tots els components, serveis, adaptadors, validadors i estils sense cap error (`Application bundle generation complete`), confirmant que el tipatge estricte, les dependències i l'empaquetat són completament funcionals i llestos per al desplegament.


Pujar-lo a GIT les actualitzacions fetes al repositori


```bash
#iniciar el GIT
git init

# cambiar a branca ra3-serveis
git switch ra3-serveis
git status
```

Pujares les branques creades localment al remot.

```bash
git add .
git commit -m "Pujar les noves funcions de l'aplicatiu"
git push -u origin ra3-serveis
git push -u origin ra4-navegacio
# entoria tendira que ir en la resta de  ramas ya que es una continuacion
```

Ho podrem verificar de la següent manera.

```bash
git branch -a
git log --oneline --decorate --max-count=5
```

### 4.4. Branch ra4-navegacio

**AQUII la Parte 4**


Iniciarem el servei per poder visualitzar el funcionament de l'aplicatiu.

```bash
ng serve --open
```

Pujar-lo a GIT les actualitzacions fetes al repositori


```bash
#iniciar el GIT
git init

# cambiar a branca ra3-serveis
git switch ra4-navegacio
git status
```

Pujares les branques creades localment al remot.

```bash
git add .
git commit -m "Pujar les noves funcions de l'aplicatiu"
git push -u origin ra4-navegacio
# entoria tendira que ir en la resta de  ramas ya que es una continuacion
```

Ho podrem verificar de la següent manera.

```bash
git branch -a
git log --oneline --decorate --max-count=5
```

------------------------------------------------------

## 5. Estructura del Projecte

Actualizar estructura segons evolucioni el projecte

```text
ioc-angular-gestor-usuario-hector-jimenez/
├── .github/                                                 # Workflow i accions de CI/CD
├── public/                                                  # (recursos estàtics)
├── tools/
│     └── api/
│          └── usuaris.json                                  # API Mock per a json-server (port 4301)
├── docs/
│     ├── formularis.md                                      # Documentació de Formularis Reactius
│     ├── models.md                                          # Documentació de Models i Adaptadors
│     └── serveis.md                                         # Documentació del Servei HTTP
├── src/                                                     # Codi font de l'aplicació
│   ├── environments/
│   │      └── environment.ts                                # Configuració de l'API URL
│   ├── app/                                                 # Components, serveis i mòduls
│   │   ├── adaptadors/
│   │   │       └── usuari.adaptador.ts                      # Adaptador de dades API -> Model intern
│   │   ├── components/
│   │   │       ├── barra-filtres-usuari/
│   │   │       │     ├── barra-filtres-usuari.component.ts
│   │   │       │     ├── barra-filtres-usuari.component.html
│   │   │       │     └── barra-filtres-usuari.component.scss
│   │   │       ├── detall-usuari/
│   │   │       │     ├── detall-usuari.component.ts
│   │   │       │     ├── detall-usuari.component.html
│   │   │       │     └── detall-usuari.component.scss
│   │   │       ├── etiqueta-rol/
│   │   │       │     ├── etiqueta-rol.component.ts
│   │   │       │     ├── etiqueta-rol.component.html
│   │   │       │     └── etiqueta-rol.component.scss
│   │   │       ├── formulari-usuari/                        # Formulari reactiu d'alta/cerca amb historial
│   │   │       │     ├── formulari-usuari.component.ts
│   │   │       │     ├── formulari-usuari.component.html
│   │   │       │     └── formulari-usuari.component.scss
│   │   │       ├── llista-usuaris/
│   │   │       │     ├── llista-usuaris.component.ts
│   │   │       │     ├── llista-usuaris.component.html
│   │   │       │     └── llista-usuaris.component.scss
│   │   │       └── targeta-usuari/
│   │   │             ├── targeta-usuari.component.ts
│   │   │             ├── targeta-usuari.component.html
│   │   │             └── targeta-usuari.component.scss
│   │   ├── moks/
│   │   │     └── dades-usuaris.mock                         # Recull de dades
│   │   ├── services/
│   │   │     ├── usuari.service.ts                          # Servei HTTP amb Signals i RxJS switchMap
│   │   │     └── historial-cerques.service.ts               # Servei de localStorage amb try/catch
│   │   ├── models/
│   │   │     └── usuaris.model.ts                           # Interficies de l'usuari
│   │   ├── validacions/
│   │   │     ├── comuns.validators.ts                       # Validadors síncrons reutilitzables
│   │   │     ├── usuari.validators.ts                       # Validadors síncrons i asíncrons
│   │   │     └── index.ts
│   │   ├── pages/                                           # (preparatori, amb .gitkeep)
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.routes.ts
│   │   └── app.config.ts
│   ├── index.html                                           # Fitxer HTML principal
│   ├── main.ts
│   └── styles.scss                                          # Estils globals
├── angular.json                                             # Configuració de l'Angular CLI
├── package.json                                             # Manifest de dependències i scripts
├── tsconfig.json                                            # Configuració base de TypeScript
├── README.md
└── .gitignore                                               # Fitxers exclosos de Git (node_modules, dist)
```

------------------------------------------------------

## 6. Tecnologies Utilitzades

- **Frontend**: *Angular, TypeScript, HTML5, CSS3 / SCSS*

- **Entorn i Gestor de Paquets**: *Node.js, NPM*

- **IDE & Control de Versions**: *Visual Studio Code, Git, GitHub*

------------------------------------------------------

## 7. Autors i Llicència

Desenvolupat per **Hector Jimenez Cruz**.

(En el cas d'haver de comentar.)
Projecte creat sota la llicència MIT - consulta el fitxer LICENSE per a més detalls.

------------------------------------------------------

