import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car } from '../models/car.model'; 

@Injectable({
  providedIn: 'root'
})
export class CarService {

  private apiUrl = 'http://localhost:53191/api/car';

  constructor(private http: HttpClient) { }

  // פונקציה שמביאה את כל הרכבים מהשרת
  getAllCars(): Observable<Car[]> {
    return this.http.get<Car[]>(`${this.apiUrl}/getallcars`);
  }

  // car.service.ts
  getCarById(id: number): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/getcarbyid/${id}`);
  }
}