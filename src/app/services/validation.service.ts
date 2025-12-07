import { Injectable } from '@angular/core';

export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ValidationService {
  
  /**
   * Validates email format
   */
  validateEmail(email: string): ValidationResult {
    if (!email || email.trim() === '') {
      return { isValid: false, message: 'L\'email est requis' };
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { isValid: false, message: 'Format d\'email invalide' };
    }
    
    return { isValid: true };
  }

  /**
   * Validates password strength
   */
  validatePassword(password: string): ValidationResult {
    if (!password || password.trim() === '') {
      return { isValid: false, message: 'Le mot de passe est requis' };
    }
    
    if (password.length < 8) {
      return { isValid: false, message: 'Le mot de passe doit contenir au moins 8 caractères' };
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
      return { isValid: false, message: 'Le mot de passe doit contenir au moins une minuscule' };
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      return { isValid: false, message: 'Le mot de passe doit contenir au moins une majuscule' };
    }
    
    if (!/(?=.*\d)/.test(password)) {
      return { isValid: false, message: 'Le mot de passe doit contenir au moins un chiffre' };
    }
    
    return { isValid: true };
  }

  /**
   * Validates number range
   */
  validateNumberRange(value: number | null | undefined, min: number, max: number, fieldName: string): ValidationResult {
    if (value === null || value === undefined || value === 0) {
      return { isValid: false, message: `${fieldName} est requis` };
    }
    
    if (isNaN(value)) {
      return { isValid: false, message: `${fieldName} doit être un nombre valide` };
    }
    
    if (value < min) {
      return { isValid: false, message: `${fieldName} doit être au moins ${min}` };
    }
    
    if (value > max) {
      return { isValid: false, message: `${fieldName} ne peut pas dépasser ${max}` };
    }
    
    return { isValid: true };
  }

  /**
   * Validates required field
   */
  validateRequired(value: any, fieldName: string): ValidationResult {
    if (value === null || value === undefined || value === '' || (typeof value === 'string' && value.trim() === '')) {
      return { isValid: false, message: `${fieldName} est requis` };
    }
    return { isValid: true };
  }

  /**
   * Validates text length
   */
  validateTextLength(value: string, minLength: number, maxLength: number, fieldName: string): ValidationResult {
    if (!value || value.trim() === '') {
      return { isValid: false, message: `${fieldName} est requis` };
    }
    
    if (value.length < minLength) {
      return { isValid: false, message: `${fieldName} doit contenir au moins ${minLength} caractères` };
    }
    
    if (value.length > maxLength) {
      return { isValid: false, message: `${fieldName} ne peut pas dépasser ${maxLength} caractères` };
    }
    
    return { isValid: true };
  }

  /**
   * Validates time format and logical constraints
   */
  validateTime(time: string, fieldName: string): ValidationResult {
    if (!time || time.trim() === '') {
      return { isValid: false, message: `${fieldName} est requis` };
    }
    
    const timeRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(time)) {
      return { isValid: false, message: `${fieldName} doit être au format HH:MM` };
    }
    
    return { isValid: true };
  }

  /**
   * Validates that wake time is before sleep time
   */
  validateTimeOrder(wakeTime: string, sleepTime: string): ValidationResult {
    if (!wakeTime || !sleepTime) {
      return { isValid: true }; // Let individual validators handle required
    }
    
    const wake = this.timeToMinutes(wakeTime);
    const sleep = this.timeToMinutes(sleepTime);
    
    if (wake >= sleep) {
      return { isValid: false, message: 'L\'heure de réveil doit être antérieure à l\'heure de coucher' };
    }
    
    return { isValid: true };
  }

  /**
   * Validates that at least one checkbox is selected
   */
  validateAtLeastOne(checks: { [key: string]: boolean }, fieldName: string): ValidationResult {
    const hasSelection = Object.values(checks).some(value => value === true);
    if (!hasSelection) {
      return { isValid: false, message: `Veuillez sélectionner au moins une ${fieldName}` };
    }
    return { isValid: true };
  }

  /**
   * Helper: Convert time string to minutes
   */
  private timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  /**
   * Get password strength indicator
   */
  getPasswordStrength(password: string): { strength: 'weak' | 'medium' | 'strong'; message: string } {
    if (!password || password.length < 8) {
      return { strength: 'weak', message: 'Faible' };
    }
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/(?=.*[a-z])/.test(password)) strength++;
    if (/(?=.*[A-Z])/.test(password)) strength++;
    if (/(?=.*\d)/.test(password)) strength++;
    if (/(?=.*[@$!%*?&])/.test(password)) strength++;
    
    if (strength <= 2) {
      return { strength: 'weak', message: 'Faible' };
    } else if (strength <= 4) {
      return { strength: 'medium', message: 'Moyen' };
    } else {
      return { strength: 'strong', message: 'Fort' };
    }
  }
}

