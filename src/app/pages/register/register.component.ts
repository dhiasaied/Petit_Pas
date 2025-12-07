import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ModalService } from '../../services/modal.service';
import { ValidationService } from '../../services/validation.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  selectedRole: string = 'parents'; // parents, enfants, avs
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  
  firstNameError: string = '';
  lastNameError: string = '';
  emailError: string = '';
  passwordError: string = '';
  confirmPasswordError: string = '';
  passwordStrength: { strength: 'weak' | 'medium' | 'strong'; message: string } | null = null;
  
  firstNameTouched: boolean = false;
  lastNameTouched: boolean = false;
  emailTouched: boolean = false;
  passwordTouched: boolean = false;
  confirmPasswordTouched: boolean = false;

  constructor(
    private router: Router,
    private modalService: ModalService,
    private validationService: ValidationService
  ) { }

  selectRole(role: string) {
    this.selectedRole = role;
  }

  validateFirstName() {
    this.firstNameTouched = true;
    const result = this.validationService.validateRequired(this.firstName, 'Le prénom');
    this.firstNameError = result.isValid ? '' : (result.message || '');
  }

  validateLastName() {
    this.lastNameTouched = true;
    const result = this.validationService.validateRequired(this.lastName, 'Le nom');
    this.lastNameError = result.isValid ? '' : (result.message || '');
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

    // Re-validate confirm password if it's already been touched
    if (this.confirmPasswordTouched) {
      this.validateConfirmPassword();
    }
  }

  validateConfirmPassword() {
    this.confirmPasswordTouched = true;
    if (!this.confirmPassword || this.confirmPassword.trim() === '') {
      this.confirmPasswordError = 'La confirmation du mot de passe est requise';
      return;
    }
    
    if (this.confirmPassword !== this.password) {
      this.confirmPasswordError = 'Les mots de passe ne correspondent pas';
      return;
    }
    
    this.confirmPasswordError = '';
  }

  isFormValid(): boolean {
    const firstNameValid = this.validationService.validateRequired(this.firstName, 'Le prénom').isValid;
    const lastNameValid = this.validationService.validateRequired(this.lastName, 'Le nom').isValid;
    const emailValid = this.validationService.validateEmail(this.email).isValid;
    const passwordValid = this.validationService.validatePassword(this.password).isValid;
    const confirmPasswordValid = this.confirmPassword === this.password && this.confirmPassword !== '';
    
    return firstNameValid && lastNameValid && emailValid && passwordValid && confirmPasswordValid;
  }

  register(form: any) {
    if (!form.valid || !this.isFormValid()) {
      // Mark all fields as touched to show errors
      this.firstNameTouched = true;
      this.lastNameTouched = true;
      this.emailTouched = true;
      this.passwordTouched = true;
      this.confirmPasswordTouched = true;
      this.validateFirstName();
      this.validateLastName();
      this.validateEmail();
      this.validatePassword();
      this.validateConfirmPassword();
      
      this.modalService.error(
        'Veuillez corriger les erreurs dans le formulaire avant de continuer.',
        'Formulaire invalide'
      );
      return;
    }

    // Mock registration logic
    console.log(`Registering as ${this.selectedRole}`);
    console.log('User data:', {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      role: this.selectedRole
    });

    // Show success message and redirect to login
    this.modalService.success(
      'Votre compte a été créé avec succès ! Vous pouvez maintenant vous connecter.',
      'Inscription réussie'
    );

    // Redirect to login after a short delay
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}

