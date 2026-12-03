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

  // Llegeix el paràmetre :id de la ruta amb ActivatedRoute de forma reactiva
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

  // Llegeix el queryParam 'tab' per controlar la pestanya activa (?tab=perfil per defecte)
  readonly pestanyaActiva = toSignal(
    this.route.queryParamMap.pipe(
      map(params => {
        const tab = params.get('tab');
        return tab === 'rols' || tab === 'activitat' ? tab : 'perfil';
      })
    ),
    { initialValue: 'perfil' as PestanyaDetall }
  );

  /**
   * [EAC4 - Exercici 2] Navegació programàtica amb Router per tornar al catàleg.
   */
  tornarAlCataleg(): void {
    this.router.navigate(['/usuaris']);
  }
}