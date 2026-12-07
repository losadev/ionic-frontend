import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CsrfTokenService {

  token = signal<string>('');

  constructor() { }

  setToken() {
    const match = document.cookie.split('; ')
      .find((row) => row.startsWith(`${encodeURIComponent('XSRF-TOKEN')}=`));

    const token = match ? decodeURIComponent(match.split('=')[1]) : null;
    if(token) {
      this.token.set(token);
    }
  }

  getToken() {
    return this.token();
  }
}
