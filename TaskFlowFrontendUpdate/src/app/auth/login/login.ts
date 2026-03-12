/* |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
             login.ts
||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||| */

import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  /* -------------------- Inject -------------------- */
  fb = inject(FormBuilder);
  auth = inject(Auth);
  router = inject(Router);
  refresh = inject(ChangeDetectorRef);

  /* -------------------- State -------------------- */
  errorMsg = '';
  isLoading = false;

  /* -------------------- Form -------------------- */
  login_form = this.fb.group({
    email: ['biswaprakashmandal22@gmail.com', [Validators.required, Validators.email]],
    password: ['biswaprakashmandal22@gmail.com', [Validators.required]],
  });

  /* -------------------- Login -------------------- */
  login() {
    if (this.login_form.invalid) { this.login_form.markAllAsTouched(); return; }

    this.errorMsg = '';
    this.isLoading = true;

    this.auth.login(this.login_form.value).subscribe({
      next: (res: any) => {
        this.auth.saveToken(res.token);
        this.auth.saveUser({ fullname: res.fullname, email: res.email, userId: res.id });
        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.errorMsg = err.error?.message || 'Invalid email or password. Please try again.';
        setTimeout(() => { this.refresh.detectChanges(); }, 2000);
      },
    });
  }

}