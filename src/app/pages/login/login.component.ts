import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ModalService } from '../../services/modal.service';
import { ValidationService } from '../../services/validation.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  selectedRole: string = 'parents'; // parents, enfants, avs
  email: string = '';
  password: string = '';
  
  emailError: string = '';
  passwordError: string = '';
  passwordStrength: { strength: 'weak' | 'medium' | 'strong'; message: string } | null = null;
  
  emailTouched: boolean = false;
  passwordTouched: boolean = false;

  constructor(
    private router: Router,
    private modalService: ModalService,
    private validationService: ValidationService
  ) { }

  selectRole(role: string) {
    this.selectedRole = role;
  }

  validateEmail() {
    this.emailTouched = true;
    const result = this.validationService.validateEmail(this.email);
    this.emailError = result.isValid ? '' : (result.message || '');
  }

  validatePassword() {
    this.passwordTouched = true;
    const result = this.validationService.validatePassword(this.password);
    this.passwordError = result.isValid ? '' : (result.message || '');
    
    if (this.password) {
      this.passwordStrength = this.validationService.getPasswordStrength(this.password);
    } else {
      this.passwordStrength = null;
    }
  }

  isFormValid(): boolean {
    const emailValid = this.validationService.validateEmail(this.email).isValid;
    const passwordValid = this.validationService.validatePassword(this.password).isValid;
    return emailValid && passwordValid;
  }

  login(form: any) {
    if (!form.valid || !this.isFormValid()) {
      // Mark all fields as touched to show errors
      this.emailTouched = true;
      this.passwordTouched = true;
      this.validateEmail();
      this.validatePassword();
      
      this.modalService.error(
        'Veuillez corriger les erreurs dans le formulaire avant de continuer.',
        'Formulaire invalide'
      );
      return;
    }

    // Mock login logic
    console.log(`Logging in as ${this.selectedRole}`);

    // Redirect based on role
    switch (this.selectedRole) {
      case 'parents':
        this.router.navigate(['/parents']);
        break;
      case 'enfants':
        this.router.navigate(['/enfants']);
        break;
      case 'avs':
        this.router.navigate(['/avs']);
        break;
      default:
        this.router.navigate(['/home']);
    }
  }

  forgotPassword() {
    this.router.navigate(['/forget-password']);
  }

  signUp() {
    this.router.navigate(['/register']);
  }
}
