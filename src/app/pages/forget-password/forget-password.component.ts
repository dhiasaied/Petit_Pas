import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ModalService } from '../../services/modal.service';
import { ValidationService } from '../../services/validation.service';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss'
})
export class ForgetPasswordComponent {
  email: string = '';
  emailError: string = '';
  emailTouched: boolean = false;
  isEmailSent: boolean = false;

  constructor(
    private router: Router,
    private modalService: ModalService,
    private validationService: ValidationService
  ) { }

  validateEmail() {
    this.emailTouched = true;
    const result = this.validationService.validateEmail(this.email);
    this.emailError = result.isValid ? '' : (result.message || '');
  }

  isFormValid(): boolean {
    return this.validationService.validateEmail(this.email).isValid;
  }

  resetPassword(form: any) {
    if (!form.valid || !this.isFormValid()) {
      this.emailTouched = true;
      this.validateEmail();
      
      this.modalService.error(
        'Veuillez entrer une adresse email valide.',
        'Email invalide'
      );
      return;
    }

    // Mock password reset logic
    console.log('Password reset requested for:', this.email);

    // Show success message
    this.isEmailSent = true;
    this.modalService.success(
      `Un email de réinitialisation a été envoyé à ${this.email}. Veuillez vérifier votre boîte de réception.`,
      'Email envoyé'
    );
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  resendEmail() {
    this.isEmailSent = false;
    this.email = '';
    this.emailTouched = false;
    this.emailError = '';
  }
}

