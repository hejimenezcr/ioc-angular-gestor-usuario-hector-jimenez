import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormulariUsuariComponent } from './formulari-usuari.component';

describe('FormulariUsuariComponent', () => {
  let component: FormulariUsuariComponent;
  let fixture: ComponentFixture<FormulariUsuariComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormulariUsuariComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormulariUsuariComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
