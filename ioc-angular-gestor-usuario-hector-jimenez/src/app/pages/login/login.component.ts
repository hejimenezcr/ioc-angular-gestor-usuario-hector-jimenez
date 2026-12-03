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

  /**
   * Valida les credencials contra AuthService i redirigeix al returnUrl si l'accés és vàlid.
   */
  iniciarSessio(): void {
    if (this.formulari.invalid) return;

    const { email, password } = this.formulari.getRawValue();
    const ok = this.authService.login(email, password);

    if (!ok) {
      this.missatgeError.set('Credencials incorrectes. Revisa el correu i la contrasenya simulada.');
      return;
    }

    this.missatgeError.set(null);

    // Llegeix el queryParam 'returnUrl' establert pel guard; si no n'hi ha, va a /admin/gestio
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/admin/gestio';
    this.router.navigateByUrl(returnUrl);
  }
}