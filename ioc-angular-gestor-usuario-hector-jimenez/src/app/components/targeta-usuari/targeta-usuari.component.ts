import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Usuari } from '../../models/usuari.model';
import { EtiquetaRolComponent } from '../etiqueta-rol/etiqueta-rol.component';

@Component({
  selector: 'app-targeta-usuari',
  standalone: true,
  imports: [DatePipe, RouterLink, EtiquetaRolComponent],
  // [EAC4 - Exercici 5] Estratègia OnPush: evita re-renderitzats innecessaris de cada targeta
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './targeta-usuari.component.scss',
  templateUrl: './targeta-usuari.component.html'
})
export class TargetaUsuariComponent {
  @Input({ required: true }) usuari!: Usuari;
  @Input() seleccionat = false;
  @Output() selecciona = new EventEmitter<Usuari>();

  // Notifica la selecció ràpida (vista prèvia) cap al component pare
  notificaSeleccio(): void {
    this.selecciona.emit(this.usuari);
  }
}