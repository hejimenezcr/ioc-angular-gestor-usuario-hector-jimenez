import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TargetaUsuariComponent } from './targeta-usuari.component';

describe('TargetaUsuariComponent', () => {
  let component: TargetaUsuariComponent;
  let fixture: ComponentFixture<TargetaUsuariComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TargetaUsuariComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TargetaUsuariComponent);
    component = fixture.componentInstance;
    
    // Passem un usuari de prova per a l'Input obligatori
    component.usuari = {
      id: '1',
      nom: 'Usuari Prova',
      email: 'prova@example.com',
      rol: 'Desenvolupador',
      dataAlta: '2026-01-01',
      puntuacio: 80,
      destacat: false,
      actiu: true,
      descripcio: 'Descripció de prova'
    };

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});