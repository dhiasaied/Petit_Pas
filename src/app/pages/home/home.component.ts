import { Component } from '@angular/core';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  
  constructor(private modalService: ModalService) {}

  readMore(articleType: string) {
    const articles: { [key: string]: { title: string; content: string } } = {
      'anxiety': {
        title: 'Gérer l\'anxiété au quotidien',
        content: `
          <div style="text-align: left; line-height: 1.8;">
            <h3 style="color: #667eea; margin-bottom: 1rem; font-size: 1.2rem;">Comprendre l'anxiété chez l'enfant autiste</h3>
            <p>L'anxiété est fréquente chez les enfants présentant un trouble du spectre de l'autisme (TSA), souvent liée aux difficultés de communication, aux changements de routine, ou à la surcharge sensorielle. Une approche structurée et prévisible peut significativement réduire ces manifestations.</p>
            
            <h4 style="color: #667eea; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Techniques de gestion de l'anxiété</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li><strong>Routines prévisibles :</strong> Établir des horaires réguliers pour les repas, le coucher et les activités quotidiennes. Utiliser des supports visuels (pictogrammes, planning) pour aider l'enfant à anticiper les événements.</li>
              <li><strong>Espaces calmes :</strong> Créer un coin apaisant avec des objets sensoriels (couverture lestée, casque antibruit, objets à manipuler) où l'enfant peut se retirer en cas de surcharge.</li>
              <li><strong>Techniques de respiration :</strong> Enseigner des exercices simples de respiration profonde, adaptés à l'âge et aux capacités de l'enfant. Utiliser des supports visuels (comptage, bulles) pour guider la respiration.</li>
              <li><strong>Communication visuelle :</strong> Utiliser des échelles d'émotions pour aider l'enfant à identifier et exprimer son niveau d'anxiété.</li>
            </ul>
            
            <h4 style="color: #667eea; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Stratégies préventives</h4>
            <p>Anticiper les situations anxiogènes en préparant l'enfant à l'avance. Utiliser des scénarios sociaux ou des histoires sociales pour expliquer ce qui va se passer. Pratiquer des techniques de relaxation régulièrement, pas seulement en situation de crise.</p>
            
            <h4 style="color: #667eea; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Quand consulter un professionnel</h4>
            <p>Si l'anxiété persiste malgré ces techniques, interfère significativement avec les activités quotidiennes, ou s'accompagne de comportements d'automutilation, il est recommandé de consulter un psychologue ou un psychiatre spécialisé en TSA.</p>
          </div>
        `
      },
      'memory': {
        title: 'Jeu de mémoire sonore',
        content: `
          <div style="text-align: left; line-height: 1.8;">
            <h3 style="color: #f093fb; margin-bottom: 1rem; font-size: 1.2rem;">Stimuler l'attention auditive et la mémoire</h3>
            <p>Le jeu de mémoire sonore est une activité thérapeutique conçue pour développer les compétences cognitives et sensorielles des enfants autistes, en particulier leur capacité d'écoute sélective et leur mémoire de travail.</p>
            
            <h4 style="color: #f093fb; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Bénéfices cognitifs</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li><strong>Attention auditive :</strong> Améliore la capacité à se concentrer sur des stimuli sonores spécifiques tout en filtrant les distractions environnementales.</li>
              <li><strong>Mémoire de travail :</strong> Développe la capacité à retenir et traiter des informations auditives à court terme.</li>
              <li><strong>Discrimination auditive :</strong> Aide à distinguer et identifier différents sons, ce qui est essentiel pour le développement du langage.</li>
              <li><strong>Compétences séquentielles :</strong> Renforce la capacité à suivre et reproduire des séquences sonores.</li>
            </ul>
            
            <h4 style="color: #f093fb; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Comment utiliser l'activité</h4>
            <p>L'activité "Écoute et Trouve" disponible dans l'espace enfants propose une progression adaptative :</p>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li>Commencez par des sons familiers (animaux, objets du quotidien)</li>
              <li>Augmentez progressivement la complexité (sons similaires, séquences)</li>
              <li>Utilisez le suivi des progrès pour adapter la difficulté</li>
              <li>Pratiquez régulièrement, de préférence dans un environnement calme</li>
            </ul>
            
            <h4 style="color: #f093fb; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Intégration dans le quotidien</h4>
            <p>Cette activité peut être intégrée dans le planning quotidien de l'enfant. Une pratique régulière de 10-15 minutes par jour peut produire des améliorations notables en quelques semaines. Les progrès sont automatiquement suivis dans l'espace de suivi pour permettre un ajustement personnalisé.</p>
          </div>
        `
      },
      'meals': {
        title: 'Idées de repas colorés',
        content: `
          <div style="text-align: left; line-height: 1.8;">
            <h3 style="color: #4facfe; margin-bottom: 1rem; font-size: 1.2rem;">Nutrition adaptée pour enfants sélectifs</h3>
            <p>Les enfants autistes présentent souvent des particularités alimentaires, incluant une sélectivité alimentaire, des sensibilités sensorielles aux textures et aux saveurs, et des préférences marquées. Une approche créative et structurée peut aider à élargir progressivement leur répertoire alimentaire.</p>
            
            <h4 style="color: #4facfe; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Principes de présentation</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li><strong>Visuel attractif :</strong> Utilisez des couleurs vives et contrastées. Organisez les aliments de manière géométrique ou créative (visages, animaux, formes) pour stimuler l'intérêt visuel.</li>
              <li><strong>Séparation des aliments :</strong> Beaucoup d'enfants autistes préfèrent que les aliments ne se touchent pas. Utilisez des compartiments ou des assiettes à sections.</li>
              <li><strong>Présentation prévisible :</strong> Maintenez une présentation cohérente pour créer un sentiment de sécurité et de prévisibilité.</li>
              <li><strong>Portions adaptées :</strong> Commencez par de petites portions pour éviter la surcharge sensorielle.</li>
            </ul>
            
            <h4 style="color: #4facfe; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Idées de repas équilibrés</h4>
            <p><strong>Petit-déjeuner :</strong> Créez des "assiettes arc-en-ciel" avec des fruits colorés (fraises, myrtilles, bananes), des céréales, et des protéines (œufs, fromage). Utilisez des emporte-pièces pour créer des formes amusantes.</p>
            <p><strong>Déjeuner :</strong> Préparez des "assiettes thématiques" (ex: "assiette soleil" avec riz au centre et légumes en rayons). Variez les textures progressivement tout en respectant les préférences de l'enfant.</p>
            <p><strong>Dîner :</strong> Proposez des soupes colorées, des purées de légumes variées, ou des plats en portions séparées. L'aspect visuel peut aider à accepter de nouveaux aliments.</p>
            
            <h4 style="color: #4facfe; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Stratégies d'introduction</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li>Impliquez l'enfant dans la préparation (choix des couleurs, disposition)</li>
              <li>Introduisez un nouvel aliment à la fois, en commençant par des variantes d'aliments déjà acceptés</li>
              <li>Utilisez des supports visuels (photos, pictogrammes) pour présenter les repas à l'avance</li>
              <li>Créez un environnement calme et sans pression au moment des repas</li>
              <li>Respectez les signaux de satiété et ne forcez jamais</li>
            </ul>
            
            <h4 style="color: #4facfe; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Consultation professionnelle</h4>
            <p>En cas de sélectivité alimentaire sévère, de perte de poids, ou de carences nutritionnelles, consultez un diététicien ou un nutritionniste spécialisé en TSA. L'espace "Mes Repas" permet de suivre les préférences et d'établir des routines alimentaires structurées.</p>
          </div>
        `
      }
    };
    
    const article = articles[articleType];
    if (article) {
      this.modalService.show({
        title: article.title,
        message: article.content,
        type: 'info',
        animation: 'calm'
      });
    }
  }
}
