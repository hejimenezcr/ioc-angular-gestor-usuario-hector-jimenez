import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HistorialCerquesService {
  private readonly CLAU_STORAGE = 'eac3_historial_cerques';
  private readonly _historial = signal<string[]>(this.carregarHistorial());
  readonly historial = this._historial.asReadonly();

  afegirCerca(terme: string): void {
    const net = terme.trim();
    if (!net || net.length < 3) return;

    const actuals = this._historial();
    // Evita duplicats consecutius
    if (actuals[0] === net) return;

    const nouHistorial = [net, ...actuals.filter(t => t !== net)].slice(0, 5);
    this._historial.set(nouHistorial);
    this.desarStorage(nouHistorial);
  }

  netejar(): void {
    this._historial.set([]);
    try {
      localStorage.removeItem(this.CLAU_STORAGE);
    } catch (e) {
      console.warn('No s\'ha pogut netejar el localStorage', e);
    }
  }

  private carregarHistorial(): string[] {
    try {
      const dades = localStorage.getItem(this.CLAU_STORAGE);
      return dades ? JSON.parse(dades) : [];
    } catch (e) {
      console.error('Error llegint localStorage:', e);
      return [];
    }
  }

  private desarStorage(llista: string[]): void {
    try {
      localStorage.setItem(this.CLAU_STORAGE, JSON.stringify(llista));
    } catch (e) {
      console.error('Error guardant a localStorage:', e);
    }
  }
}