import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CarService } from '../../services/car';
import { RentService } from '../../services/rent';
import { Car } from '../../models/car.model';
import Swal from 'sweetalert2'; // ייבוא ספריית ההודעות המעוצבות

@Component({
  selector: 'app-car-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, MatIconModule],
  templateUrl: './car-details.html',
  styleUrls: ['./car-details.css']
})
export class CarDetailsComponent implements OnInit {
  car?: Car;
  totalPrice = 0;
  totalDays = 0;

  today: string = new Date().toISOString().split('T')[0];
  maxDate: string;

  rentRequest = {
    codeCustomer: 1, 
    codeCar: 0,
    startDate: '',
    endDate: '',
    goal: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private carService: CarService,
    private rentService: RentService
  ) {
    const date = new Date();
    date.setMonth(date.getMonth() + 1);
    this.maxDate = date.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      if (id) {
        this.carService.getCarById(id).subscribe({
          next: (res) => {
            this.car = res;
            this.rentRequest.codeCar = res.code;
          },
          error: (err) => console.error('שגיאה בטעינת רכב:', err)
        });
      }
    });
  }

  get isFormValid(): boolean {
    return !!(
      this.rentRequest.startDate && 
      this.rentRequest.endDate && 
      this.totalDays > 0 &&
      this.rentRequest.goal && this.rentRequest.goal.trim().length > 1
    );
  }

  calculateTotal() {
    if (!this.rentRequest.startDate || !this.rentRequest.endDate || !this.car) {
      this.totalPrice = 0;
      this.totalDays = 0;
      return;
    }

    const start = new Date(this.rentRequest.startDate);
    const end = new Date(this.rentRequest.endDate);
    
    if (end <= start) {
      this.totalPrice = 0;
      this.totalDays = 0;
      return;
    }

    const diff = end.getTime() - start.getTime();
    this.totalDays = Math.ceil(diff / (1000 * 60 * 60 * 24));

    const dailyPrice = this.totalDays >= 3 ? this.car.priceForThreeDaysAndMore : this.car.priceForDay;
    this.totalPrice = this.totalDays * dailyPrice;
  }

  submitOrder() {
  this.rentService.addRent(this.rentRequest).subscribe({
    next: (res: any) => {
      // res הוא אובייקט כמו { status: "SUCCESS" }
      const status = res.status;

      if (status === "SUCCESS") {
        Swal.fire({
          icon: 'success',
          title: 'ההזמנה בוצעה!',
          text: 'נסיעה טובה',
          timer: 2000,
          showConfirmButton: false
        }).then(() => this.router.navigate(['/cars']));
      } else if (status === "OCCUPIED") {
        Swal.fire('רכב תפוס', 'התאריכים שבחרת כבר תפוסים', 'error');
      } else {
        Swal.fire('אופס...', 'השרת החזיר: ' + status, 'warning');
      }
    },
    error: (err) => {
      console.error("שגיאה:", err);
      Swal.fire('שגיאת תקשורת', 'לא ניתן להתחבר לשרת', 'error');
    }
  });
}
}
