import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function senseParaula(paraula: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const text = String(control.value || '').toLowerCase();
    return text.includes(paraula.toLowerCase()) ? { paraulaProhibida: { paraula } } : null;
  };
}