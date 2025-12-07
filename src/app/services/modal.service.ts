import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

export interface ModalData {
  title?: string;
  message: string;
  /** A simplified message version using very simple language for children */
  simpleMessage?: string;
  /** Optional URL or inline SVG string for a calm illustration to show in the modal */
  illustration?: string;
  /** Alt text for the illustration for screen readers */
  illustrationAlt?: string;
  /** Optional sound to play when modal opens (use sparingly) */
  soundUrl?: string;
  /** Preferred animation: 'calm' | 'none' */
  animation?: 'calm' | 'none';
  type?: 'info' | 'success' | 'warning' | 'error' | 'confirm';
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  private modalSubject = new Subject<ModalData | null>();
  public modal$: Observable<ModalData | null> = this.modalSubject.asObservable();

  show(data: ModalData): void {
    this.modalSubject.next(data);
  }

  hide(): void {
    this.modalSubject.next(null);
  }

  // Helper methods for common modal types
  info(message: string, title: string = 'Information'): void {
    this.show({ title, message, type: 'info' });
  }

  success(message: string, title: string = 'Succès'): void {
    this.show({ title, message, type: 'success' });
  }

  warning(message: string, title: string = 'Attention'): void {
    this.show({ title, message, type: 'warning' });
  }

  error(message: string, title: string = 'Erreur'): void {
    this.show({ title, message, type: 'error' });
  }

  confirm(message: string, title: string = 'Confirmation', onConfirm?: () => void, onCancel?: () => void): void {
    this.show({
      title,
      message,
      type: 'confirm',
      confirmText: 'Confirmer',
      cancelText: 'Annuler',
      onConfirm,
      onCancel
    });
  }
}

