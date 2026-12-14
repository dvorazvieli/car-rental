import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

// הממשק שמתכתב עם ה-DTO ב-C#
export interface CustomersDTO {
  Id: number;
  firstName: string;
  lastName: string;
  email: string;
  codeCity: number;
  address: string;
  numRents: number;
  password?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = 'http://localhost:53191/api/customer'; // ודאי שהפורט נכון
  private currentUserSubject = new BehaviorSubject<CustomersDTO | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        this.currentUserSubject.next(JSON.parse(savedUser));
      } catch (e) {
        this.logout();
      }
    }
  }

  // --- הפונקציה המעודכנת ---
  login(id: number, password: string): Observable<CustomersDTO> {
    // השדות id ו-password באותיות קטנות כדי להתאים ל-LoginModel ב-C#
    return this.http.post<CustomersDTO>(`${this.apiUrl}/login`, { id, password })
      .pipe(
        tap(user => {
          localStorage.setItem('user', JSON.stringify(user));
          this.currentUserSubject.next(user);
        }),
        catchError(this.handleError)
      );
  }

  logout(): void {
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  get isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  get currentUserValue(): CustomersDTO | null {
    return this.currentUserSubject.value;
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'אירעה שגיאה בחיבור לשרת';
    
    if (error.status === 401) {
      errorMessage = 'תעודת זהות או סיסמה שגויים';
    } else if (error.status === 400) {
      errorMessage = 'נתוני התחברות לא תקינים (400)';
    } else if (error.error instanceof ErrorEvent) {
      errorMessage = `שגיאת לקוח: ${error.error.message}`;
    } else {
      errorMessage = `שגיאת שרת: ${error.status}`;
    }
    
    return throwError(() => new Error(errorMessage));
  }
}