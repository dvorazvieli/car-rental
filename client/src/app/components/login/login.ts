import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  userId: number | null = null;
  password: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    if (!this.userId || !this.password) {
      this.errorMessage = 'נא למלא את כל השדות';
      return;
    }

    this.authService.login(this.userId, this.password).subscribe({
      next: (user: any) => {
        console.log('התחברת בהצלחה!', user);
        this.router.navigate(['/cars']); 
      },
      error: (err: any) => {
        console.error(err);
        this.errorMessage = 'תעודת זהות או סיסמה שגויים';
      }
    });
  }
}