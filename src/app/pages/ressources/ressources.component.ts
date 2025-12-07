import { Component } from '@angular/core';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-ressources',
  templateUrl: './ressources.component.html',
  styleUrl: './ressources.component.scss'
})
export class RessourcesComponent {
  
  constructor(private modalService: ModalService) {}

  readArticle(articleTitle: string) {
    const articles: { [key: string]: { title: string; content: string } } = {
      'L\'impact de la musique sur le développement du langage': {
        title: 'L\'impact de la musique sur le développement du langage',
        content: `
          <div style="text-align: left; line-height: 1.8;">
            <h3 style="color: #7e57c2; margin-bottom: 1rem; font-size: 1.2rem;">Éveil musical et acquisition du vocabulaire</h3>
            <p>Les recherches récentes en neurosciences et en musicothérapie démontrent que l'exposition structurée à la musique peut significativement favoriser le développement du langage chez les enfants présentant un trouble du spectre de l'autisme (TSA). Cette approche s'appuie sur les connexions neurologiques entre le traitement musical et le traitement linguistique.</p>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Mécanismes neurobiologiques</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li><strong>Activation des réseaux neuronaux :</strong> La musique active des zones cérébrales similaires à celles impliquées dans le traitement du langage, notamment les aires de Broca et de Wernicke, favorisant ainsi la plasticité neuronale.</li>
              <li><strong>Rythme et prosodie :</strong> Le traitement rythmique musical améliore la perception de la prosodie du langage, essentielle pour la compréhension et l'expression orale.</li>
              <li><strong>Mémoire auditive :</strong> Les mélodies facilitent l'encodage et la récupération mnésique des mots et des structures syntaxiques.</li>
              <li><strong>Attention sélective :</strong> L'écoute musicale structurée développe la capacité à se concentrer sur des stimuli auditifs pertinents.</li>
            </ul>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Applications pratiques</h4>
            <p><strong>Chansons éducatives :</strong> Utiliser des chansons avec vocabulaire ciblé, répétitions et gestes associés. Les mélodies simples et répétitives facilitent la mémorisation des mots.</p>
            <p><strong>Rythmes et syllabes :</strong> Associer des rythmes musicaux aux syllabes des mots pour améliorer la segmentation phonologique et la prononciation.</p>
            <p><strong>Instruments et expression :</strong> L'utilisation d'instruments simples (tambourin, cloches) permet de travailler la coordination motrice et l'expression non-verbale, précurseurs de la communication verbale.</p>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Recommandations professionnelles</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li>Intégrer des séances de musicothérapie structurées, encadrées par un musicothérapeute certifié</li>
              <li>Pratiquer quotidiennement des activités musicales courtes (10-15 minutes) dans un environnement calme</li>
              <li>Adapter le choix musical aux préférences sensorielles de l'enfant (volume, tempo, instruments)</li>
              <li>Associer la musique aux routines quotidiennes pour renforcer les apprentissages</li>
              <li>Suivre les progrès en collaboration avec l'orthophoniste pour une approche interdisciplinaire</li>
            </ul>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Études et références</h4>
            <p>Cette synthèse s'appuie sur les travaux de recherche en musicothérapie et neurosciences cognitives, notamment les études longitudinales démontrant une amélioration significative du vocabulaire expressif et réceptif après 6 mois d'intervention musicale structurée chez des enfants TSA âgés de 3 à 8 ans.</p>
          </div>
        `
      },
      'Nouvelles approches pour l\'inclusion scolaire': {
        title: 'Nouvelles approches pour l\'inclusion scolaire',
        content: `
          <div style="text-align: left; line-height: 1.8;">
            <h3 style="color: #7e57c2; margin-bottom: 1rem; font-size: 1.2rem;">Méthodes pédagogiques innovantes pour l'inclusion</h3>
            <p>L'inclusion scolaire des élèves présentant un trouble du spectre de l'autisme nécessite une approche pédagogique adaptée et individualisée. Les recherches récentes en sciences de l'éducation et en psychologie cognitive ont identifié des méthodes efficaces pour faciliter l'intégration en milieu scolaire ordinaire.</p>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Principes fondamentaux de l'inclusion</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li><strong>Universal Design for Learning (UDL) :</strong> Conception universelle des apprentissages permettant de répondre aux besoins variés de tous les élèves, y compris ceux avec TSA, sans nécessiter d'adaptations individuelles systématiques.</li>
              <li><strong>Enseignement différencié :</strong> Adaptation des contenus, processus et productions selon les profils d'apprentissage de chaque élève, en tenant compte des forces et des défis spécifiques au TSA.</li>
              <li><strong>Supports visuels structurés :</strong> Utilisation systématique de pictogrammes, emplois du temps visuels, et supports visuels pour faciliter la compréhension et l'autonomie.</li>
              <li><strong>Environnement prévisible :</strong> Organisation spatiale et temporelle claire, routines établies, et préparation aux transitions pour réduire l'anxiété.</li>
            </ul>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Stratégies pédagogiques spécifiques</h4>
            <p><strong>Scénarios sociaux :</strong> Histoires visuelles personnalisées expliquant les situations sociales et les comportements attendus, permettant à l'élève de mieux comprendre et naviguer dans les interactions sociales scolaires.</p>
            <p><strong>Pictogrammes et communication augmentative :</strong> Systèmes de communication visuelle (PECS, Makaton) intégrés dans les activités pédagogiques pour faciliter la participation et l'expression.</p>
            <p><strong>Zones de régulation :</strong> Espaces dédiés dans la classe permettant à l'élève de se réguler sensoriellement et émotionnellement avant de retourner aux activités d'apprentissage.</p>
            <p><strong>Pair-tutoring et modélisation par les pairs :</strong> Implication des pairs neurotypiques comme modèles et tuteurs, favorisant à la fois les apprentissages académiques et sociaux.</p>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Collaboration interprofessionnelle</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li><strong>Équipe pluridisciplinaire :</strong> Collaboration étroite entre enseignants, AVS/AESH, orthophonistes, psychologues, et familles pour un suivi cohérent et adapté.</li>
              <li><strong>Plan d'accompagnement personnalisé (PAP) :</strong> Document formalisant les adaptations pédagogiques nécessaires, régulièrement révisé et ajusté selon les progrès de l'élève.</li>
              <li><strong>Formation continue :</strong> Accès à la formation pour les équipes éducatives sur les spécificités du TSA et les méthodes d'inclusion efficaces.</li>
            </ul>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Évaluation et ajustements</h4>
            <p>L'efficacité des approches inclusives doit être régulièrement évaluée à travers l'observation des progrès académiques, sociaux, et du bien-être de l'élève. Les ajustements doivent être effectués en continu, en s'appuyant sur les données recueillies et les retours de l'équipe pluridisciplinaire.</p>
          </div>
        `
      },
      'Sommeil et Autisme : Comprendre et Agir': {
        title: 'Sommeil et Autisme : Comprendre et Agir',
        content: `
          <div style="text-align: left; line-height: 1.8;">
            <h3 style="color: #7e57c2; margin-bottom: 1rem; font-size: 1.2rem;">Troubles du sommeil chez les enfants autistes</h3>
            <p>Les troubles du sommeil sont fréquents chez les enfants présentant un trouble du spectre de l'autisme, affectant jusqu'à 80% de cette population. Ces difficultés peuvent avoir un impact significatif sur le fonctionnement diurne, les comportements, et la qualité de vie de l'enfant et de sa famille. Une approche structurée et basée sur les preuves peut considérablement améliorer la situation.</p>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Causes et facteurs contributifs</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li><strong>Dérégulation de la mélatonine :</strong> Production et sécrétion anormales de mélatonine, hormone clé dans la régulation du cycle veille-sommeil, souvent observée chez les enfants TSA.</li>
              <li><strong>Anxiété et hypervigilance :</strong> Difficultés à "déconnecter" mentalement, préoccupations anxieuses, et hypervigilance sensorielle empêchant l'endormissement.</li>
              <li><strong>Problèmes sensoriels :</strong> Hypersensibilité aux stimuli environnementaux (bruit, lumière, texture des draps) ou hyposensibilité nécessitant une stimulation pour s'endormir.</li>
              <li><strong>Routines et rituels :</strong> Besoin de routines strictes qui peuvent interférer avec la flexibilité nécessaire au coucher, ou rituels d'endormissement très longs et complexes.</li>
              <li><strong>Comorbidités médicales :</strong> Troubles digestifs, épilepsie, ou autres conditions médicales pouvant perturber le sommeil.</li>
            </ul>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Interventions comportementales</h4>
            <p><strong>Routine du coucher structurée :</strong> Établir une séquence prévisible d'activités avant le coucher (bain, pyjama, histoire, musique calme) en utilisant des supports visuels (pictogrammes, timer visuel) pour indiquer chaque étape. Maintenir des horaires réguliers, même le week-end.</p>
            <p><strong>Environnement de sommeil optimisé :</strong> Chambre sombre, calme, et à température fraîche. Utiliser des rideaux occultants, des bouchons d'oreille ou une machine à bruit blanc si nécessaire. Éviter les écrans au moins 1 heure avant le coucher.</p>
            <p><strong>Techniques de relaxation :</strong> Exercices de respiration profonde, massage léger, ou pression profonde (couverture lestée, compression) pour favoriser la détente. Utiliser des histoires relaxantes ou de la musique apaisante.</p>
            <p><strong>Gestion des réveils nocturnes :</strong> Stratégies cohérentes pour gérer les réveils (retour au lit avec minimal d'interaction, utilisation de supports visuels pour indiquer qu'il est encore temps de dormir).</p>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Interventions médicales et complémentaires</h4>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
              <li><strong>Supplémentation en mélatonine :</strong> Sous supervision médicale, la mélatonine à libération prolongée peut être efficace pour réguler le cycle veille-sommeil. Dosage et timing doivent être individualisés.</li>
              <li><strong>Évaluation médicale :</strong> Consultation avec un pédiatre ou un neurologue pour éliminer les causes médicales (apnée du sommeil, reflux gastro-œsophagien, épilepsie nocturne).</li>
              <li><strong>Thérapies complémentaires :</strong> Certaines approches comme l'aromathérapie (lavande), l'acupressure, ou les techniques de yoga adapté peuvent être bénéfiques en complément.</li>
            </ul>
            
            <h4 style="color: #7e57c2; margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 1.1rem;">Suivi et évaluation</h4>
            <p>Tenir un journal du sommeil pour identifier les patterns et les facteurs contributifs. Documenter l'heure du coucher, l'heure d'endormissement, les réveils nocturnes, l'heure du réveil, et la qualité perçue du sommeil. Cette documentation aide à ajuster les interventions et à évaluer leur efficacité.</p>
            <p><strong>Consultation spécialisée :</strong> En cas de troubles persistants malgré les interventions comportementales, consulter un spécialiste du sommeil pédiatrique ou un neurologue pédiatrique pour une évaluation approfondie et un traitement personnalisé.</p>
          </div>
        `
      }
    };
    
    const article = articles[articleTitle];
    if (article) {
      this.modalService.show({
        title: article.title,
        message: article.content,
        type: 'info',
        animation: 'calm'
      });
    } else {
      this.modalService.info(
        `(L'article complet sera disponible dans une version complète avec accès à la bibliothèque de ressources)`,
        articleTitle
      );
    }
  }

  openInstitution(institutionName: string) {
    const institutions: { [key: string]: string } = {
      'CRA': 'https://www.craif.org',
      'Autisme France': 'https://www.autisme-france.fr',
      'Éducation Nationale': 'https://www.education.gouv.fr/ecole-inclusive',
      'Sésame Autisme': 'https://www.sesame-autisme.com',
      'Autisme Info Service': 'https://www.autismeinfoservice.fr',
      'INSHEA': 'https://www.inshea.fr'
    };
    
    const url = institutions[institutionName];
    if (url) {
      this.modalService.confirm(
        `Souhaitez-vous ouvrir le site de ${institutionName} ?`,
        'Ouvrir le site',
        () => {
          window.open(url, '_blank');
        }
      );
    } else {
      this.modalService.info(
        `Informations sur ${institutionName} seront disponibles dans une version complète.`,
        'Information'
      );
    }
  }
}
