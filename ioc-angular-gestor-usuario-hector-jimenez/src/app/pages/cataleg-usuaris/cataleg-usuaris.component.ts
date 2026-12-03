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

  readonly usuariSeleccionat = signal<Usuari | undefined>(undefined);

  ngOnInit(): void {
    // [EAC4 - Exercici 2] Recupera filtres inicials des dels queryParams (?q=...&rol=...)
    const q = this.route.snapshot.queryParamMap.get('q') ?? '';
    const rol = this.route.snapshot.queryParamMap.get('rol') ?? 'Tots';
    this.usuariService.cercar({ terme: q, rol });
  }

  /**
   * Actualitza els resultats i reflecteix el text i el rol als queryParams de la URL.
   */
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