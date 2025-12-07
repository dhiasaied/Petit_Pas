import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, ElementRef, ViewChild, Renderer2 } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { ModalService, ModalData } from '../../services/modal.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent implements OnInit, OnDestroy {
  modalData: ModalData | null = null;
  private subscription: Subscription = new Subscription();
  private audio: HTMLAudioElement | null = null;
  private previousActiveElement: HTMLElement | null = null;
  @ViewChild('modalContainer', { static: false }) modalContainer?: ElementRef;
  // whether to show the full message (for caregivers) or the simplified message by default
  showDetails = false;

  constructor(
    private modalService: ModalService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.subscription = this.modalService.modal$.subscribe(data => {
      this.modalData = data;
      if (isPlatformBrowser(this.platformId)) {
        if (data) {
          // Lock scroll and save previous focus
          document.body.style.overflow = 'hidden';
          this.previousActiveElement = document.activeElement as HTMLElement;
          // Play gentle sound if provided
          if (data.soundUrl) {
            this.playSound(data.soundUrl);
          }
          // After view updates, focus first focusable element
          setTimeout(() => this.focusFirst(), 50);
        } else {
          document.body.style.overflow = '';
          this.stopSound();
          // restore focus
          if (this.previousActiveElement) {
            try { this.previousActiveElement.focus(); } catch {}
          }
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  private playsReducedMotion(): boolean {
    if (!isPlatformBrowser(this.platformId)) return true;
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  }

  playSound(url: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    // respect reduced motion preference: avoid autoplaying when user prefers reduced motion
    if (this.playsReducedMotion()) return;
    this.stopSound();
    try {
      this.audio = new Audio(url);
      this.audio.preload = 'auto';
      this.audio.volume = 0.6;
      // small, calm sounds should not loop by default
      this.audio.play().catch(() => {
        // autoplay might be blocked; ignore silently
      });
    } catch (e) {}
  }

  // Safe replay helper for template
  replaySound(): void {
    if (this.modalData?.soundUrl) {
      this.playSound(this.modalData.soundUrl);
    }
  }

  private stopSound(): void {
    try {
      if (this.audio) {
        this.audio.pause();
        this.audio.currentTime = 0;
      }
    } catch {}
    this.audio = null;
  }

  // Focus management: focus first focusable element inside modal, trap tabbing
  private focusFirst(): void {
    if (!this.modalContainer) return;
    const el: HTMLElement = this.modalContainer.nativeElement;
    const focusable = el.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable && focusable.length) {
      try { focusable[0].focus(); } catch {}
    } else {
      // fallback to container
      try { el.focus(); } catch {}
    }
    // attach keydown listener to trap Tab and handle Escape
    this.renderer.listen(el, 'keydown', (e: KeyboardEvent) => this.onKeydown(e));
  }

  private onKeydown(e: KeyboardEvent): void {
    if (!this.modalContainer) return;
    const container: HTMLElement = this.modalContainer.nativeElement;
    if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = Array.from(container.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )).filter(f => !f.hasAttribute('disabled'));
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    }
  }

  close(): void {
    if (this.modalData?.onCancel) {
      this.modalData.onCancel();
    }
    this.modalService.hide();
  }

  confirm(): void {
    if (this.modalData?.onConfirm) {
      this.modalData.onConfirm();
    }
    this.modalService.hide();
  }

  getIconClass(): string {
    if (!this.modalData) return '';
    
    switch (this.modalData.type) {
      case 'success':
        return 'fa-circle-check';
      case 'error':
        return 'fa-circle-xmark';
      case 'warning':
        return 'fa-triangle-exclamation';
      case 'confirm':
        return 'fa-circle-question';
      default:
        return 'fa-circle-info';
    }
  }

  getIconColor(): string {
    if (!this.modalData) return '';
    
    switch (this.modalData.type) {
      case 'success':
        return '#4CAF50';
      case 'error':
        return '#f44336';
      case 'warning':
        return '#ff9800';
      case 'confirm':
        return '#2196F3';
      default:
        return '#2196F3';
    }
  }
}

