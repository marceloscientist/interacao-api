import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false,
})
export class LoginComponent {
  email = '';
  senha = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    if (!this.email || !this.senha) {
      this.authService.showMessage('Email e senha são obrigatórios', true);
      return;
    }

    this.loading = true;
    this.authService.login(this.email, this.senha).subscribe({
      next: () => {
        this.loading = false;
        this.authService.showMessage('Login realizado com sucesso');
        this.router.navigate(['/clientes']);
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}
