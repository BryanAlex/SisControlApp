import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  msg = '';

  constructor(private api: ApiService, private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get name() { return this.registerForm.get('name'); }
  get email() { return this.registerForm.get('email'); }
  get password() { return this.registerForm.get('password'); }

  register() {
    if (this.registerForm.invalid) {
      this.msg = '❌ Por favor completa todos los campos correctamente.';
      return;
    }

    const { name, email, password } = this.registerForm.value;

    this.api.register({ name, email, password }).subscribe({
      next: (res) => {
        console.log('Usuario registrado:', res);
        this.msg = '✅ Usuario registrado con éxito';
        localStorage.setItem('auth_token', res.token);
        this.registerForm.reset();
      },
      error: (err) => {
        console.error('Error de registro:', err.error);
        this.msg = '❌ ' + (err.error?.error || 'Error en el registro');
      }
    });
  }

  // Getter para acceder más fácil en el HTML
  get f() {
    return this.registerForm.controls;
  }

  logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  this.router.navigate(['/login']);
}
}