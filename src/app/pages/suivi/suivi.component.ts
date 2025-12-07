import { Component } from '@angular/core';
import { ModalService } from '../../services/modal.service';
import { ValidationService } from '../../services/validation.service';

interface WeeklyMetrics {
  concentration: number;
  langage: number;
  anxiete: number;
  autonomie: number;
  hyperactivite: 'faible' | 'moyenne' | 'élevée';
}

interface Recommendation {
  title: string;
  detail: string;
}

@Component({
  selector: 'app-suivi',
  templateUrl: './suivi.component.html',
  styleUrl: './suivi.component.scss'
})
export class SuiviComponent {
  current: WeeklyMetrics = {
    concentration: 60,
    langage: 50,
    anxiete: 40,
    autonomie: 55,
    hyperactivite: 'moyenne'
  };
  previous: WeeklyMetrics | null = null;

  improvementText: string = '';
  weaknesses: string[] = [];
  recommendations: Recommendation[] = [];
  report: string = '';

  // Validation errors
  concentrationError: string = '';
  langageError: string = '';
  anxieteError: string = '';
  autonomieError: string = '';

  // Touched states
  concentrationTouched: boolean = false;
  langageTouched: boolean = false;
  anxieteTouched: boolean = false;
  autonomieTouched: boolean = false;

  constructor(
    private modal: ModalService,
    private validationService: ValidationService
  ) {}

  validateConcentration() {
    this.concentrationTouched = true;
    const result = this.validationService.validateNumberRange(
      this.current.concentration, 0, 100, 'La concentration'
    );
    this.concentrationError = result.isValid ? '' : (result.message || '');
  }

  validateLangage() {
    this.langageTouched = true;
    const result = this.validationService.validateNumberRange(
      this.current.langage, 0, 100, 'Le langage'
    );
    this.langageError = result.isValid ? '' : (result.message || '');
  }

  validateAnxiete() {
    this.anxieteTouched = true;
    const result = this.validationService.validateNumberRange(
      this.current.anxiete, 0, 100, 'La gestion de l\'anxiété'
    );
    this.anxieteError = result.isValid ? '' : (result.message || '');
  }

  validateAutonomie() {
    this.autonomieTouched = true;
    const result = this.validationService.validateNumberRange(
      this.current.autonomie, 0, 100, 'L\'autonomie'
    );
    this.autonomieError = result.isValid ? '' : (result.message || '');
  }

  isFormValid(form: any): boolean {
    const concValid = !this.concentrationError && this.current.concentration >= 0 && this.current.concentration <= 100;
    const langValid = !this.langageError && this.current.langage >= 0 && this.current.langage <= 100;
    const anxValid = !this.anxieteError && this.current.anxiete >= 0 && this.current.anxiete <= 100;
    const autoValid = !this.autonomieError && this.current.autonomie >= 0 && this.current.autonomie <= 100;
    
    return concValid && langValid && anxValid && autoValid;
  }

  analyze(form: any) {
    // Mark all fields as touched
    this.concentrationTouched = true;
    this.langageTouched = true;
    this.anxieteTouched = true;
    this.autonomieTouched = true;

    // Validate all fields
    this.validateConcentration();
    this.validateLangage();
    this.validateAnxiete();
    this.validateAutonomie();

    if (!this.isFormValid(form)) {
      this.modal.error(
        'Veuillez corriger les erreurs dans le formulaire avant de lancer l\'analyse.',
        'Formulaire invalide'
      );
      return;
    }

    this.weaknesses = this.computeWeaknesses(this.current);
    this.recommendations = this.generateRecommendations(this.current, this.weaknesses);
    this.improvementText = this.computeImprovement(this.previous, this.current);
    this.report = this.buildReport();
    this.previous = { ...this.current };
    this.modal.info('Analyse terminée. Rapport prêt pour impression.', 'Analyse IA');
  }

  print() {
    window.print();
  }

  private computeWeaknesses(m: WeeklyMetrics): string[] {
    const low = (v: number) => v < 50;
    const res: string[] = [];
    if (low(m.concentration)) res.push('concentration');
    if (low(m.langage)) res.push('langage');
    if (low(m.anxiete)) res.push('gestion de l’anxiété');
    if (low(m.autonomie)) res.push('autonomie');
    return res;
  }

  private generateRecommendations(m: WeeklyMetrics, weak: string[]): Recommendation[] {
    const recs: Recommendation[] = [];
    if (weak.includes('concentration')) {
      recs.push({ title: 'Exercices d’attention', detail: 'Séquences de 5 minutes avec timer visuel, jeu de mémoire sonore, renforcement positif.' });
    }
    if (weak.includes('langage')) {
      recs.push({ title: 'Communication', detail: 'PECS niveau adapté, imitation de mots, livres avec pictogrammes.' });
    }
    if (weak.includes('gestion de l’anxiété')) {
      recs.push({ title: 'Calme et régulation', detail: 'Respiration guidée 4-4, coin calme, musique douce, pression profonde.' });
    }
    if (weak.includes('autonomie')) {
      recs.push({ title: 'Routines TEACCH', detail: 'Tableau de tâches séquentielles (toilette, habillage, repas) avec bacs et pictos.' });
    }
    if (m.hyperactivite === 'élevée') {
      recs.push({ title: 'Pauses sensorielles fréquentes', detail: 'Toutes les 60 min: trampoline, parcours moteur, balle lourde.' });
    }
    return recs.length ? recs : [{ title: 'Maintien des acquis', detail: 'Continuer les routines, varier les renforçateurs et célébrer les réussites.' }];
  }

  private computeImprovement(prev: WeeklyMetrics | null, curr: WeeklyMetrics): string {
    if (!prev) {
      return 'Première mesure enregistrée cette semaine.';
    }
    const deltaConc = Math.round(((curr.concentration - prev.concentration) / Math.max(prev.concentration, 1)) * 100);
    const deltaLang = Math.round(((curr.langage - prev.langage) / Math.max(prev.langage, 1)) * 100);
    const msg: string[] = [];
    if (deltaConc > 0) msg.push(`concentration de ${deltaConc}%`);
    if (deltaLang > 0) msg.push(`langage de ${deltaLang}%`);
    return msg.length
      ? `Votre enfant a amélioré sa ${msg.join(' et ')} cette semaine.`
      : 'Pas d’amélioration significative; ajustez les activités et les renforçateurs.';
  }

  private buildReport(): string {
    const lines: string[] = [];
    lines.push('Rapport hebdomadaire – AVS/Parents');
    lines.push(`Concentration: ${this.current.concentration}/100`);
    lines.push(`Langage: ${this.current.langage}/100`);
    lines.push(`Gestion de l’anxiété: ${this.current.anxiete}/100`);
    lines.push(`Autonomie: ${this.current.autonomie}/100`);
    lines.push(`Hyperactivité: ${this.current.hyperactivite}`);
    lines.push('Points faibles détectés: ' + (this.weaknesses.join(', ') || 'aucun'));
    lines.push('Recommandations:');
    this.recommendations.forEach((r, i) => lines.push(`${i + 1}. ${r.title} – ${r.detail}`));
    lines.push('Commentaires IA: ' + this.improvementText);
    return lines.join('\n');
  }
}

