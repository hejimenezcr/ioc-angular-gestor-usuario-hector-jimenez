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
    // Flux de cerca reactiu amb RxJS switchMap per cancel·lar peticions anteriors obsoletes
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

  /**
   * [EAC4 - Exercici 2] Obté un usuari concret pel seu identificador des de l'API REST.
   * Permet carregar directament la vista /usuaris/:id encara que s'entri per URL directa.
   */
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