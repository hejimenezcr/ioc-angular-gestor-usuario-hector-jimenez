import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { senseParaula } from '../../validacions/comuns.validators';
import { emailDisponible } from '../../validacions/usuari.validators';
import { HistorialCerquesService } from '../../services/historial-cerques.service';
import { UsuariService } from '../../services/usuari.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-formulari-usuari',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulari-usuari.component.html',
  styleUrl: './formulari-usuari.component.scss'
})
export class FormulariUsuariComponent {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  readonly usuariService = inject(UsuariService);
  readonly historialService = inject(HistorialCerquesService);

  readonly enviant = signal(false);

  // Formulari Reactiu amb Validació Síncrona i Asíncrona
  readonly formulari = this.fb.group({
    terme: ['', [Validators.minLength(3), senseParaula('admin')]],
    emailAlta: ['', [Validators.required, Validators.email], [emailDisponible(this.http, environment.apiUrl)]],
    nomAlta: ['', [Validators.required, Validators.minLength(4)]],
    rolAlta: ['Desenvolupador', Validators.required],
    puntuacioAlta: [80, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  executarCerca(): void {
    const terme = this.formulari.controls.terme.value || '';
    this.historialService.afegirCerca(terme);
    this.usuariService.cercar({ terme, rol: 'Tots' });
  }

  reutilitzarCerca(terme: string): void {
    this.formulari.controls.terme.setValue(terme);
    this.executarCerca();
  }

  crearNouUsuari(): void {
    if (this.formulari.invalid || this.formulari.pending) return;

    this.enviant.set(true);
    const nou = {
      nom: this.formulari.controls.nomAlta.value!,
      email: this.formulari.controls.emailAlta.value!,
      rol: this.formulari.controls.rolAlta.value! as any,
      puntuacio: this.formulari.controls.puntuacioAlta.value!
    };

    this.usuariService.crearUsuari(nou).subscribe({
      next: () => {
        alert('Usuari creat amb èxit!');
        this.enviant.set(false);
      },
      error: () => this.enviant.set(false)
    });
  }

  // A formulari-usuari.component.ts:
  buidarHistorial(): void {
    this.historialService.netejar();
    this.formulari.controls.terme.reset('');
  }
}