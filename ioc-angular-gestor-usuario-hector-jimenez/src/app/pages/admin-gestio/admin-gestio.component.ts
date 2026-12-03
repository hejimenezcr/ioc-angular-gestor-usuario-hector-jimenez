import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UsuariService } from '../../services/usuari.service';

@Component({
  selector: 'app-admin-gestio',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './admin-gestio.component.html',
  styleUrl: './admin-gestio.component.scss'
})
export class AdminGestioComponent implements OnInit {
  readonly authService = inject(AuthService);
  readonly usuariService = inject(UsuariService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    // Assegura que les dades estiguin carregades si s'entra directament a /admin/gestio
    if (this.usuariService.estat().estat === 'inicial') {
      this.usuariService.carregarTot();
    }
  }

  tancarSessio(): void {
    this.authService.logout();
    this.router.navigate(['/usuaris']);
  }
}