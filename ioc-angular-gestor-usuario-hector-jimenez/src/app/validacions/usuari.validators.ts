import { AbstractControl, ValidationErrors, AsyncValidatorFn } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable, of, timer } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';

/**
 * Validador asíncron que comprova contra l'API local si el correu electrònic
 * ja està registrat a la col·lecció /emailsExistents.
 * Aplica un debounce de 500 ms mitjançant timer(500) i switchMap.
 */
export function emailDisponible(http: HttpClient, apiUrl: string): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const email = String(control.value || '').trim().toLowerCase();

    // Si el camp és buit o no té format d'email bàsic, no fem petició HTTP
    if (!email || !email.includes('@')) {
      return of(null);
    }

    return timer(500).pipe(
      switchMap(() =>
        http.get<{ id: string; email: string }[]>(`${apiUrl}/emailsExistents`).pipe(
          map(llista =>
            llista.some(item => item.email.toLowerCase() === email)
              ? { emailDuplicat: { email } }
              : null
          ),
          catchError(() => of(null))
        )
      )
    );
  };
}