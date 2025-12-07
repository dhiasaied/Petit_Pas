import { Component } from '@angular/core';
import { ModalService } from '../../services/modal.service';
import { ValidationService } from '../../services/validation.service';

interface ChildProfile {
  age: number;
  hyperactivity: 'faible' | 'moyenne' | 'élevée';
  difficulties: { langage: boolean; concentration: boolean; anxiete: boolean };
  wakeTime: string;
  sleepTime: string;
  familyPreferences: string;
}

interface ScheduleBlock {
  time: string;
  activity: string;
  description: string;
  icon?: string;
  category: 'routine' | 'apprentissage' | 'sensoriel' | 'communication' | 'calme' | 'repas' | 'jeu' | 'soin';
}

@Component({
  selector: 'app-planning',
  templateUrl: './planning.component.html',
  styleUrl: './planning.component.scss'
})
export class PlanningComponent {
  profile: ChildProfile = {
    age: 6,
    hyperactivity: 'moyenne',
    difficulties: { langage: true, concentration: true, anxiete: false },
    wakeTime: '07:30',
    sleepTime: '20:30',
    familyPreferences: ''
  };

  generated: boolean = false;
  schedule: ScheduleBlock[] = [];

  // Validation errors
  ageError: string = '';
  wakeTimeError: string = '';
  sleepTimeError: string = '';
  timeOrderError: string = '';
  difficultiesError: string = '';
  familyPreferencesError: string = '';

  // Touched states
  ageTouched: boolean = false;
  wakeTimeTouched: boolean = false;
  sleepTimeTouched: boolean = false;
  familyPreferencesTouched: boolean = false;
  difficultiesTouched: boolean = false;

  constructor(
    private modal: ModalService,
    private validationService: ValidationService
  ) {}

  validateAge() {
    this.ageTouched = true;
    const result = this.validationService.validateNumberRange(
      this.profile.age, 2, 18, 'L\'âge'
    );
    this.ageError = result.isValid ? '' : (result.message || '');
  }

  validateWakeTime() {
    this.wakeTimeTouched = true;
    const result = this.validationService.validateTime(this.profile.wakeTime, 'L\'heure de réveil');
    this.wakeTimeError = result.isValid ? '' : (result.message || '');
    this.validateTimeOrder();
  }

  validateSleepTime() {
    this.sleepTimeTouched = true;
    const result = this.validationService.validateTime(this.profile.sleepTime, 'L\'heure de coucher');
    this.sleepTimeError = result.isValid ? '' : (result.message || '');
    this.validateTimeOrder();
  }

  validateTimeOrder() {
    if (this.wakeTimeTouched && this.sleepTimeTouched) {
      const result = this.validationService.validateTimeOrder(
        this.profile.wakeTime,
        this.profile.sleepTime
      );
      this.timeOrderError = result.isValid ? '' : (result.message || '');
    }
  }

  validateDifficulties() {
    this.difficultiesTouched = true;
    const result = this.validationService.validateAtLeastOne(
      this.profile.difficulties,
      'difficulté'
    );
    this.difficultiesError = result.isValid ? '' : (result.message || '');
  }

  validateFamilyPreferences() {
    this.familyPreferencesTouched = true;
    if (this.profile.familyPreferences && this.profile.familyPreferences.trim() !== '') {
      const result = this.validationService.validateTextLength(
        this.profile.familyPreferences,
        10,
        500,
        'Les préférences familiales'
      );
      this.familyPreferencesError = result.isValid ? '' : (result.message || '');
    } else {
      this.familyPreferencesError = ''; // Optional field
    }
  }

  isFormValid(form: any): boolean {
    const ageValid = !this.ageError && this.profile.age >= 2 && this.profile.age <= 18;
    const wakeTimeValid = !this.wakeTimeError && !!this.profile.wakeTime;
    const sleepTimeValid = !this.sleepTimeError && !!this.profile.sleepTime;
    const timeOrderValid = !this.timeOrderError;
    const difficultiesValid = !this.difficultiesError && 
      (this.profile.difficulties.langage || this.profile.difficulties.concentration || this.profile.difficulties.anxiete);
    const preferencesValid = !this.familyPreferencesError;
    
    return !!(ageValid && wakeTimeValid && sleepTimeValid && timeOrderValid && difficultiesValid && preferencesValid);
  }

  generate(form: any) {
    // Mark all fields as touched
    this.ageTouched = true;
    this.wakeTimeTouched = true;
    this.sleepTimeTouched = true;
    this.difficultiesTouched = true;
    this.familyPreferencesTouched = true;

    // Validate all fields
    this.validateAge();
    this.validateWakeTime();
    this.validateSleepTime();
    this.validateDifficulties();
    this.validateFamilyPreferences();

    if (!this.isFormValid(form)) {
      this.modal.error(
        'Veuillez corriger les erreurs dans le formulaire avant de générer le planning.',
        'Formulaire invalide'
      );
      return;
    }

    this.schedule = this.buildTeacchSchedule(this.profile);
    this.generated = true;
    this.modal.success(
      'Emploi du temps personnalisé généré. Vous pouvez l\'imprimer ou l\'exporter.',
      'Planning prêt'
    );
  }

  print() {
    window.print();
  }

  private buildTeacchSchedule(p: ChildProfile): ScheduleBlock[] {
    const blocks: ScheduleBlock[] = [];

    const hyperBreakFreq = p.hyperactivity === 'élevée' ? 60 : p.hyperactivity === 'moyenne' ? 90 : 120;
    const add = (time: string, activity: string, description: string, category: ScheduleBlock['category'], icon?: string) => {
      blocks.push({ time, activity, description, category, icon });
    };

    add(p.wakeTime, 'Routine du matin (TEACCH)', 'Pictogrammes: se lever, toilette, s’habiller, petit-déjeuner.', 'routine', 'fa-solid fa-sun');
    add(this.addMinutes(p.wakeTime, 45), 'Transition calme', 'Choix visuel: lecture courte ou jeu calme.', 'calme', 'fa-solid fa-book');

    add(this.addMinutes(p.wakeTime, 60), 'Apprentissage structuré', this.learnBlockDesc(p), 'apprentissage', 'fa-solid fa-puzzle-piece');
    add(this.addMinutes(p.wakeTime, 90), 'Pause sensorielle', this.sensoryDesc(p), 'sensoriel', 'fa-solid fa-wind');

    add('12:00', 'Déjeuner', 'Repas avec séquençage visuel et timer.', 'repas', 'fa-solid fa-utensils');
    add('13:00', 'Jeu libre guidé', 'Choix d’activités avec panneau de pictos.', 'jeu', 'fa-solid fa-shapes');

    if (p.difficulties.langage) {
      add('15:00', 'Communication', 'Activités PECS / imitation verbale selon niveau.', 'communication', 'fa-solid fa-comments');
    }
    if (p.difficulties.concentration) {
      add('16:00', 'Attention guidée', 'Séquences courtes avec renforçateurs et timer visuel.', 'apprentissage', 'fa-solid fa-stopwatch');
    }
    if (p.difficulties.anxiete) {
      add('17:00', 'Apaisement', 'Respiration, coins calmes, musique douce.', 'calme', 'fa-solid fa-heart');
    }

    add('18:30', 'Dîner', 'Routine repas + tableau de choix.', 'repas', 'fa-solid fa-utensils');
    add(this.addMinutes('18:30', 60), 'Routine du soir', 'Douche, pyjama, histoire, coucher structuré.', 'soin', 'fa-solid fa-moon');

    // Insert extra sensory breaks depending on hyperactivity
    const firstStudyStart = this.addMinutes(p.wakeTime, 60);
    let cursor = firstStudyStart;
    while (this.toMinutes(cursor) < this.toMinutes('18:00')) {
      cursor = this.addMinutes(cursor, hyperBreakFreq);
      if (this.toMinutes(cursor) < this.toMinutes('18:00')) {
        add(cursor, 'Mini-pause sensorielle', 'Étirements, pression profonde, ballon.', 'sensoriel', 'fa-solid fa-child');
      }
    }

    return blocks.sort((a, b) => this.toMinutes(a.time) - this.toMinutes(b.time));
  }

  private learnBlockDesc(p: ChildProfile): string {
    const focus: string[] = [];
    if (p.difficulties.langage) focus.push('communication');
    if (p.difficulties.concentration) focus.push('attention');
    if (p.difficulties.anxiete) focus.push('gestion émotionnelle');
    const base = 'Atelier structuré (boîtes TEACCH, tâches séquentielles, renforcement positif).';
    return `${base} Focus: ${focus.length ? focus.join(', ') : 'compétences globales'}.`;
  }

  private sensoryDesc(p: ChildProfile): string {
    return p.hyperactivity === 'élevée'
      ? 'Saut sur trampoline, parcours moteur, exercices de proprioception.'
      : p.hyperactivity === 'moyenne'
      ? 'Fidget, respirations guidées, balles sensorielles.'
      : 'Étirements doux, lecture calme, musique douce.';
  }

  private toMinutes(hhmm: string): number {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  }

  private addMinutes(hhmm: string, minutes: number): string {
    const total = this.toMinutes(hhmm) + minutes;
    const h = Math.floor(total / 60) % 24;
    const m = total % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }
}

