import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormulariUsuariComponent } from '../../components/formulari-usuari/formulari-usuari.component';

@Component({
  selector: 'app-admin-nou-usuari',
  standalone: true,
  imports: [RouterLink, FormulariUsuariComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './admin-nou-usuari.component.html',
  styleUrl: './admin-nou-usuari.component.scss'
})
export class AdminNouUsuariComponent {}