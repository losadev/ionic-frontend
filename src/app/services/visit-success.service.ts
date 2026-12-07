import {Injectable, signal} from "@angular/core";
import {DATE_TIME_FORMAT, LOCALE} from "../constants/date.constants";

@Injectable({
  providedIn: 'root'
})
export class VisitSuccessService {

    visit_date = signal<string>('');
    showPage = false;
    
    constructor() {
    }

    setVisitDate(date: number) {
        this.visit_date.set((new Date(date * 1000)).toLocaleString(LOCALE,DATE_TIME_FORMAT));
    }

    getVisitDate() {
        return this.visit_date();
    }
}