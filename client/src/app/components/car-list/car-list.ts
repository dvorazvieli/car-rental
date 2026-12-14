import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Car } from '../../models/car.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CarService } from '../../services/car';
import { RouterModule } from '@angular/router';

@Component({
selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterModule],
  templateUrl: './car-list.html', 
  styleUrl: './car-list.css'    
})

export class CarListComponent implements OnInit {
  cars: Car[] = [];
  isLoading: boolean = true; // משתנה חדש למצב טעינה

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.loadCars();
  }

  loadCars(): void {
    this.isLoading = true; // מוודאים שהוא נדלק לפני הפנייה לשרת
    this.carService.getAllCars().subscribe({
      next: (data) => {
        this.cars = data;
        this.isLoading = false; // מכבים את הטעינה
      },
      error: (err) => {
        console.error('Error fetching cars:', err);
        this.isLoading = false; // מכבים את הטעינה גם אם יש שגיאה
      }
    });
  }

  onRent(car: Car) {
    console.log('נבחר רכב להשכרה:', car);
    alert(`הזמנת רכב מדגם ${car.code} יצאה לדרך!`);
    
    // כאן בהמשך נוסיף את הניתוב (Routing) לדף התשלום או ההזמנה
    // this.router.navigate(['/order', car.code]);
  }
}