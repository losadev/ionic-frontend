import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-error',
  templateUrl: './error.page.html',
  styleUrls: ['./error.page.scss'],
})
export class ErrorPage  {

  @Input() message!: string|null;
  @Input() statusCode!: number;

  constructor() {}

}
