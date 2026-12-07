import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FormStepService {

  step = signal<number>(1);

  constructor() { }

  next() {
    this.step.update((value) => value + 1);
  }

  previous() {
    this.step.update((value) => value - 1);
  }

  currentStep() {
    return this.step();
  }
}
