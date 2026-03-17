import { Injectable, computed, effect, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DUMMY_AUTH } from '../core.constants';

interface AuthState {
  token: string | null;
  otpRequested: boolean;
  otpVerified: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly state = signal<AuthState>({
    token: null,
    otpRequested: false,
    otpVerified: false
  });

  readonly isAuthenticated = computed(() => !!this.state().token && this.state().otpVerified);
  readonly otpRequested = computed(() => this.state().otpRequested);

  constructor(private readonly router: Router) {
    const saved = localStorage.getItem('bus_erp_token');
    if (saved) {
      this.state.update((s) => ({ ...s, token: saved, otpVerified: true }));
    }

    effect(() => {
      const token = this.state().token;
      if (token) {
        localStorage.setItem('bus_erp_token', token);
      } else {
        localStorage.removeItem('bus_erp_token');
      }
    });
  }

  loginWithPassword(identifier: string, password: string): boolean {
    const isValid =
      (identifier === DUMMY_AUTH.email || identifier === '9999999999') &&
      password === DUMMY_AUTH.password;

    if (!isValid) {
      return false;
    }

    this.state.update((s) => ({
      ...s,
      token: DUMMY_AUTH.token,
      otpRequested: true,
      otpVerified: false
    }));

    return true;
  }

  resendOtp(): void {
    if (!this.state().token) {
      return;
    }
    this.state.update((s) => ({ ...s, otpRequested: true }));
  }

  verifyOtp(otp: string): boolean {
    if (!this.state().token) {
      return false;
    }

    const isValid = otp === '123456';
    if (!isValid) {
      return false;
    }

    this.state.update((s) => ({ ...s, otpVerified: true }));
    return true;
  }

  logout(): void {
    this.state.set({ token: null, otpRequested: false, otpVerified: false });
    this.router.navigate(['/auth/login']);
  }
}

