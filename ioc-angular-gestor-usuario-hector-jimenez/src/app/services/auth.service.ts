import { Injectable, computed, signal } from '@angular/core';

export interface UsuariAutenticat {
  email: string;
  nom: string;
  rol: 'Administrador';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'ioc_eac4_sessio_usuari';

  // Credencials simulades documentades per a la revisió de l'EAC4
  readonly CREDENCIALS_DEMO = {
    email: 'admin@ioc.cat',
    password: 'ioc2026'
  };

  // Estat reactiu basat en Signals; inicialitza recuperant la sessió de sessionStorage si existeix
  private readonly usuariSignal = signal<UsuariAutenticat | null>(this.recuperarSessio());

  // Signals de només lectura exposats als components i guards
  readonly usuariActual = this.usuariSignal.asReadonly();
  readonly estaAutenticat = computed(() => this.usuariSignal() !== null);

  /**
   * Simula l'inici de sessió comprovant les credencials definides.
   * Retorna true si l'accés és vàlid i desa la sessió; false en cas contrari.
   */
  login(email: string, password: string): boolean {
    const emailNet = email.trim().toLowerCase();

    if (emailNet === this.CREDENCIALS_DEMO.email && password === this.CREDENCIALS_DEMO.password) {
      const usuari: UsuariAutenticat = {
        email: emailNet,
        nom: 'Hector Admin (IOC)',
        rol: 'Administrador'
      };
      this.usuariSignal.set(usuari);
      sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(usuari));
      return true;
    }

    return false;
  }

  /**
   * Tanca la sessió actual i neteja l'estat reactiu i l'emmagatzematge.
   */
  logout(): void {
    this.usuariSignal.set(null);
    sessionStorage.removeItem(this.STORAGE_KEY);
  }

  private recuperarSessio(): UsuariAutenticat | null {
    try {
      const raw = sessionStorage.getItem(this.STORAGE_KEY);
      return raw ? (JSON.parse(raw) as UsuariAutenticat) : null;
    } catch {
      return null;
    }
  }
}