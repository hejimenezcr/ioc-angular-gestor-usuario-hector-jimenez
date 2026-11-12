import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DatePipe } from '@angular/common';

// Imports de componentes de usuario
import { BarraFiltresUsuariComponent, FiltresUsuari } from './components/barra-filtres-usuari/barra-filtres-usuari.component';
import { LlistaUsuarisComponent } from './components/llista-usuaris/llista-usuaris.component';
import { DetallUsuariComponent } from './components/detall-usuari/detall-usuari.component';
import { FormulariUsuariComponent } from './components/formulari-usuari/formulari-usuari.component';

// Imports de modelos y datos ficticios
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