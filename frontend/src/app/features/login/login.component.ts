import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService, User, RegisterRequest } from '../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { animate, style, transition, trigger, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-login',
  template: `
    <div class="split-layout">
      <!-- Left Branding Side -->
      <div class="branding-side">
        <!-- Decorative Orbs -->
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>

        <div class="branding-content">
          <div class="brand-logo">
            <mat-icon>insights</mat-icon>
            <span>CRM Pro</span>
          </div>
          
          <h1 class="hero-headline">Supercharge your sales workflow.</h1>
          <p class="hero-subheadline">Manage leads, automate follow-ups, and close deals faster with our intelligent CRM platform.</p>
        </div>
      </div>

      <!-- Right Form Side -->
      <div class="form-side">
        <div class="form-container" @formAnimation>
          <div class="form-header">
            <h2>{{ isRegister ? 'Create an account' : 'Welcome back' }}</h2>
            <p>{{ isRegister ? 'Enter your details to get started.' : 'Please enter your details to sign in.' }}</p>
          </div>

          <!-- Segmented Toggle -->
          <div class="segmented-control">
            <button class="segment-btn" [class.active]="!isRegister" (click)="isRegister = false" type="button">Sign In</button>
            <button class="segment-btn" [class.active]="isRegister" (click)="isRegister = true" type="button">Sign Up</button>
          </div>

          <form [formGroup]="isRegister ? registerForm : loginForm" (ngSubmit)="onSubmit()" class="auth-form" autocomplete="off">
            <!-- Full Name (register only) -->
            <div class="input-group" *ngIf="isRegister">
              <label>Full Name</label>
              <div class="input-wrapper" [class.error]="registerForm.get('fullName')?.invalid && registerForm.get('fullName')?.touched">
                <mat-icon class="input-icon">person_outline</mat-icon>
                <input type="text" formControlName="fullName" placeholder="Sarah Jenkins" autocomplete="off">
              </div>
              <span class="error-text" *ngIf="registerForm.get('fullName')?.hasError('required') && registerForm.get('fullName')?.touched">Full name is required</span>
            </div>

            <!-- Username -->
            <div class="input-group">
              <label>Username</label>
              <div class="input-wrapper" [class.error]="(isRegister ? registerForm.get('username') : loginForm.get('username'))?.invalid && (isRegister ? registerForm.get('username') : loginForm.get('username'))?.touched">
                <mat-icon class="input-icon">alternate_email</mat-icon>
                <input type="text" [formControlName]="isRegister ? 'username' : 'username'" [placeholder]="isRegister ? 'choose_a_username' : 'your_username'" autocomplete="off">
              </div>
              <span class="error-text" *ngIf="(isRegister ? registerForm.get('username') : loginForm.get('username'))?.hasError('required') && (isRegister ? registerForm.get('username') : loginForm.get('username'))?.touched">Username is required</span>
            </div>

            <!-- Password -->
            <div class="input-group">
              <label>Password</label>
              <div class="input-wrapper" [class.error]="(isRegister ? registerForm.get('password') : loginForm.get('password'))?.invalid && (isRegister ? registerForm.get('password') : loginForm.get('password'))?.touched">
                <mat-icon class="input-icon">lock_outline</mat-icon>
                <input [type]="hidePassword ? 'password' : 'text'" [formControlName]="isRegister ? 'password' : 'password'" placeholder="••••••••" autocomplete="off">
                <button type="button" class="password-toggle" (click)="hidePassword = !hidePassword" tabindex="-1">
                  <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
              </div>
              <span class="error-text" *ngIf="(isRegister ? registerForm.get('password') : loginForm.get('password'))?.hasError('required') && (isRegister ? registerForm.get('password') : loginForm.get('password'))?.touched">Password is required</span>
              <span class="error-text" *ngIf="isRegister && registerForm.get('password')?.hasError('minlength') && registerForm.get('password')?.touched">Password must be at least 6 characters</span>
            </div>

            <button type="submit" class="primary-btn" [disabled]="(isRegister ? registerForm : loginForm).invalid || loading">
              <mat-spinner diameter="20" *ngIf="loading" class="btn-spinner"></mat-spinner>
              <span *ngIf="!loading">{{ isRegister ? 'Create Account' : 'Sign In' }}</span>
              <span *ngIf="loading">{{ isRegister ? 'Creating...' : 'Signing in...' }}</span>
            </button>
          </form>

          <div class="error-alert" *ngIf="errorMessage">
            <mat-icon>error_outline</mat-icon>
            <span>{{ errorMessage }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .split-layout {
      display: flex;
      min-height: 100vh;
      background: var(--color-background);
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    /* --- Left Branding Side --- */
    .branding-side {
      flex: 1.2;
      background-color: #020617;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4rem;
      border-right: 1px solid rgba(255, 255, 255, 0.05);
    }

    /* Animated Glowing Orbs */
    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      z-index: 0;
      animation: float 15s ease-in-out infinite alternate;
      opacity: 0.5;
    }
    .orb-1 {
      width: 400px;
      height: 400px;
      background: rgba(34, 197, 94, 0.2);
      top: -10%;
      left: -10%;
    }
    .orb-2 {
      width: 500px;
      height: 500px;
      background: rgba(14, 165, 233, 0.15);
      bottom: -20%;
      right: -10%;
      animation-delay: -5s;
    }
    .orb-3 {
      width: 300px;
      height: 300px;
      background: rgba(139, 92, 246, 0.15);
      top: 40%;
      left: 50%;
      animation-delay: -10s;
    }

    @keyframes float {
      0% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(50px, 30px) scale(1.1); }
      100% { transform: translate(-30px, -50px) scale(0.9); }
    }

    .branding-content {
      position: relative;
      z-index: 1;
      max-width: 560px;
      width: 100%;
    }

    .brand-logo {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      font-family: 'Fira Code', monospace;
      font-size: 1.5rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 3rem;
      background: rgba(255, 255, 255, 0.05);
      padding: 12px 20px;
      border-radius: 100px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
    }
    .brand-logo mat-icon {
      color: var(--color-cta);
    }

    .hero-headline {
      font-size: 3.5rem;
      font-weight: 700;
      color: #fff;
      line-height: 1.1;
      margin-bottom: 1.5rem;
      letter-spacing: -1px;
    }

    .hero-subheadline {
      font-size: 1.25rem;
      color: #94A3B8;
      line-height: 1.6;
      margin-bottom: 4rem;
      max-width: 90%;
    }

    /* --- Right Form Side --- */
    .form-side {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-background);
      padding: 2rem;
    }

    .form-container {
      width: 100%;
      max-width: 440px;
    }

    .form-header {
      margin-bottom: 2.5rem;
    }
    
    .form-header h2 {
      font-size: 2rem;
      font-weight: 700;
      color: var(--color-text);
      margin-bottom: 0.5rem;
      letter-spacing: -0.5px;
    }
    
    .form-header p {
      color: var(--color-text-muted);
      font-size: 1rem;
    }

    .segmented-control {
      display: flex;
      background: rgba(255, 255, 255, 0.03);
      padding: 6px;
      border-radius: 12px;
      margin-bottom: 2rem;
      border: 1px solid var(--color-border);
    }
    [data-theme="light"] .segmented-control {
      background: rgba(0,0,0,0.04);
    }

    .segment-btn {
      flex: 1;
      padding: 12px;
      border: none;
      background: transparent;
      color: var(--color-text-muted);
      font-weight: 600;
      font-size: 0.95rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .segment-btn:hover:not(.active) {
      color: var(--color-text);
    }

    .segment-btn.active {
      background: var(--color-surface);
      color: var(--color-text);
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    [data-theme="light"] .segment-btn.active {
      background: #ffffff;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .input-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .input-group label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-text);
    }

    .input-wrapper {
      display: flex;
      align-items: center;
      background: var(--color-secondary);
      border: 1px solid var(--color-border);
      border-radius: 10px;
      padding: 0 16px;
      height: 52px;
      transition: all 0.2s ease;
    }
    [data-theme="light"] .input-wrapper {
      background: #ffffff;
    }

    .input-wrapper:focus-within {
      border-color: var(--color-cta);
      box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.15);
    }
    
    .input-wrapper.error {
      border-color: var(--color-hot);
    }
    .input-wrapper.error:focus-within {
      box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
    }

    .input-icon {
      color: var(--color-text-muted);
      margin-right: 12px;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }
    .input-wrapper:focus-within .input-icon {
      color: var(--color-cta);
    }
    .input-wrapper.error .input-icon {
      color: var(--color-hot);
    }

    .input-wrapper input {
      flex: 1;
      background: transparent;
      border: none;
      color: var(--color-text);
      font-family: inherit;
      font-size: 1rem;
      outline: none;
      width: 100%;
    }
    .input-wrapper input::placeholder {
      color: #64748B;
    }

    .password-toggle {
      background: transparent;
      border: none;
      color: var(--color-text-muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      margin-left: 8px;
    }
    .password-toggle:hover {
      color: var(--color-text);
    }

    .error-text {
      color: var(--color-hot);
      font-size: 0.8rem;
      margin-top: 4px;
    }

    .primary-btn {
      margin-top: 1rem;
      height: 52px;
      background: var(--color-cta);
      color: #fff;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(34, 197, 94, 0.25);
    }

    .primary-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(34, 197, 94, 0.35);
      background: #1eb355;
    }

    .primary-btn:disabled {
      opacity: 0.65;
      cursor: not-allowed;
      box-shadow: none;
    }

    ::ng-deep .btn-spinner circle {
      stroke: #fff !important;
    }

    .error-alert {
      margin-top: 1.5rem;
      padding: 12px 16px;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      border-radius: 10px;
      color: var(--color-hot);
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 0.9rem;
      font-weight: 500;
      animation: shake 0.5s ease-in-out;
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .hero-headline { font-size: 2.75rem; }
      .branding-side { padding: 3rem; }
    }

    @media (max-width: 768px) {
      .split-layout { flex-direction: column; }
      .branding-side {
        flex: none;
        padding: 3rem 2rem;
        min-height: 400px;
      }
      .form-side {
        padding: 3rem 2rem;
      }
      .hero-headline { font-size: 2.5rem; }
    }
  `],
  animations: [
    trigger('formAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.6s cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class LoginComponent {
  loginForm: FormGroup;
  registerForm: FormGroup;
  loading = false;
  hidePassword = true;
  isRegister = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }

    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });

    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.maxLength(50)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      fullName: ['', [Validators.required, Validators.maxLength(100)]]
    });
  }

  onSubmit() {
    this.errorMessage = '';
    const form = this.isRegister ? this.registerForm : this.loginForm;

    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }

    this.loading = true;

    if (this.isRegister) {
      const request: RegisterRequest = this.registerForm.value;
      this.authService.register(request).subscribe({
        next: (user) => {
          this.authService.login(user);
          this.toastr.success('Welcome, ' + user.fullName + '!');
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
        }
      });
    } else {
      this.http.post<User>(`${environment.apiUrl}/auth/login`, this.loginForm.value).subscribe({
        next: (user) => {
          this.authService.login(user);
          this.toastr.success('Welcome back, ' + user.fullName + '!');
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.error?.message || 'Invalid username or password';
        }
      });
    }
  }
}