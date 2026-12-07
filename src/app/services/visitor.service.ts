import { Injectable, signal } from '@angular/core';
import {Visitor} from '../types/visitors.types';

@Injectable({
  providedIn: 'root'
})
export class VisitorService {

  data = signal<Visitor|null>(null);

  constructor() { }

  set(visitor: Visitor) {
    this.data.set(visitor);
  }

  get() : Visitor|null {
    return this.data();
  }
}
