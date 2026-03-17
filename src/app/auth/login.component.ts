import { Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { AuthService } from '../core/services/auth.service';
import { APP_NAME } from '../core/core.constants';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, PasswordModule, ButtonModule, CardModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly appName = APP_NAME;

  readonly loginForm = this.fb.group({
    identifier: ['', [Validators.required]],
    password: ['', [Validators.required]],
    otp: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
  });

  readonly stage = signal<'password' | 'otp'>('password');
  readonly error = signal<string | null>(null);
  readonly info = signal<string | null>(null);

  constructor() {
    effect(() => {
      if (this.auth.isAuthenticated()) {
        this.router.navigate(['/dashboard']);
      }
    });
  }

  submitPassword(): void {
    debugger;
    this.loginForm.markAllAsTouched();
    // if (  this.loginForm.invalid) {
    //   return;
    // }

    this.error.set(null);
    const identifier = this.loginForm.get('identifier')!.value?.toString().trim() ?? '';
    const password = this.loginForm.get('password')!.value?.toString().trim() ?? '';

    const ok = this.auth.loginWithPassword(identifier, password);
    if (!ok) {
      this.error.set('Invalid credentials. Use admin@123.gmail.com / 123456 or mobile 9999999999.');
      return;
    }
    this.info.set('OTP sent to your registered contact. Use 123456 to continue.');
    this.stage.set('otp');
  }

  submitOtp(): void {
    debugger;
    this.loginForm.markAllAsTouched();
    if (this.stage() !== 'otp' || this.loginForm.invalid) {
      return;
    }

    this.error.set(null);
    const otp = this.loginForm.get('otp')!.value?.toString().trim() ?? '';
    const ok = this.auth.verifyOtp(otp);
    if (!ok) {
      this.error.set('Invalid OTP. Try 123456.');
      return;
    }
    this.router.navigate(['/dashboard']);
  }

  resendOtp(): void {
    this.auth.resendOtp();
    this.info.set('New OTP generated. Use 123456.');
  }

  forgotPassword(): void {
    this.info.set('For demo purpose, use admin@123.gmail.com / 123456 to sign in.');
  }
}

