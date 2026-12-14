import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RentService {

  private apiUrl = 'http://localhost:53191/api/rent';

  constructor(private http: HttpClient) { }

  // פונקציה לביצוע הזמנה חדשה (סעיף 5)
  addRent(rent: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/addrent`, rent);
  }
  // פונקציה עתידית להצגת הזמנות למשתמש
  getRentsByCustomerId(customerId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/getbycustomer/${customerId}`);
  }
}