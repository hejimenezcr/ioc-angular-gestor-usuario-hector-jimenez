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