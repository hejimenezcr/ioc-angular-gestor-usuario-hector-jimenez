import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Usuari } from '../../models/usuari.model';
import { TargetaUsuariComponent } from '../targeta-usuari/targeta-usuari.component';

@Component({
  selector: 'app-llista-usuaris',
  standalone: true,
  imports: [ScrollingModule, TargetaUsuariComponent],
  // [EAC4 - Exercici 5] Estratègia OnPush per optimitzar el cicle de detecció de canvis
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './llista-usuaris.component.scss',
  templateUrl: './llista-usuaris.component.html',
})
export class LlistaUsuarisComponent {
  @Input({ required: true }) usuaris: Usuari[] = [];
  @Input() usuariSeleccionatId?: string;
  @Output() selecciona = new EventEmitter<Usuari>();

  propagaSeleccio(usuari: Usuari): void {
    this.selecciona.emit(usuari);
  }
}