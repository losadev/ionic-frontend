import {HttpClient, HttpHeaders, HttpParamsOptions} from "@angular/common/http";
import {Injectable} from "@angular/core";
import {Observable} from "rxjs";

type Params = Record<string, string | number | boolean >;

@Injectable({
  providedIn: 'root'
})
export class RestService {

  protected headers!: HttpHeaders; 

  constructor(private http: HttpClient) {}

  post<T>(url: string,data: unknown,withCredentials = false,params?: Params): Observable<T> {
    return this.http.post<T>(url, data, {
      headers : this.headers,
      params,
      withCredentials,
    });
  }

  get<T>(url: string, params?: Params, withCredentials=false) : Observable<T> {
    return this.http.get<T>(url, {
      headers: this.headers, 
      params, 
      withCredentials
    });
  }

  setHeaders(token: string): void {
    this.headers = new HttpHeaders();
    this.headers = this.headers.set('Authorization',`Bearer ${token}`);
  }

}