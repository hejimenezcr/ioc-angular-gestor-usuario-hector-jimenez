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

  // Reconstrueix el fil d'Ariadna reactivament cada vegada que finalitza una navegació
  readonly molles = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.construirBreadcrumbs(this.activatedRoute.root))
    ),
    { initialValue: [] }
  );

  /**
   * Recorre l'arbre de rutes actives per extreure el metadada 'breadcrumb' de cada nivell.
   */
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