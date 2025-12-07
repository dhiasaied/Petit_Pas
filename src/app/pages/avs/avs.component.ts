import { Component } from '@angular/core';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-avs',
  templateUrl: './avs.component.html',
  styleUrl: './avs.component.scss'
})
export class AvsComponent {
  searchTerm: string = '';
  selectedSpecialty: string = 'all';

  constructor(private modalService: ModalService) {}

  avsProfiles = [
    {
      id: 1,
      name: 'Sophie Martin',
      specialty: 'Orthophoniste',
      experience: '10 ans',
      photo: 'https://i.pravatar.cc/400?img=1',
      description: 'Spécialisée dans les troubles du langage chez les enfants autistes.',
      rating: 4.8,
      location: 'Paris, Île-de-France',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/sophie-martin',
        facebook: 'https://facebook.com/sophie.martin',
        twitter: 'https://twitter.com/sophiemartin'
      }
    },
    {
      id: 2,
      name: 'Thomas Dubois',
      specialty: 'Éducateur Spécialisé',
      experience: '8 ans',
      photo: 'https://i.pravatar.cc/400?img=12',
      description: 'Accompagnement scolaire et gestion des comportements.',
      rating: 4.9,
      location: 'Lyon, Auvergne-Rhône-Alpes',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/thomas-dubois',
        facebook: 'https://facebook.com/thomas.dubois'
      }
    },
    {
      id: 3,
      name: 'Marie Leroy',
      specialty: 'Psychologue',
      experience: '15 ans',
      photo: 'https://i.pravatar.cc/400?img=5',
      description: 'Soutien psychologique pour les enfants et guidance parentale.',
      rating: 5.0,
      location: 'Marseille, Provence-Alpes-Côte d\'Azur',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/marie-leroy',
        facebook: 'https://facebook.com/marie.leroy',
        twitter: 'https://twitter.com/marieleroy'
      }
    },
    {
      id: 4,
      name: 'Julien Moreau',
      specialty: 'Kinésithérapeute',
      experience: '7 ans',
      photo: 'https://i.pravatar.cc/400?img=20',
      description: 'Rééducation motrice pour enfants avec besoins spécifiques.',
      rating: 4.7,
      location: 'Toulouse, Occitanie',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/julien-moreau',
        facebook: 'https://facebook.com/julien.moreau'
      }
    },
    {
      id: 5,
      name: 'Claire Fontaine',
      specialty: 'Ergothérapeute',
      experience: '12 ans',
      photo: 'https://i.pravatar.cc/400?img=30',
      description: 'Aide à l\'autonomie et développement des compétences sensorielles.',
      rating: 4.9,
      location: 'Nantes, Pays de la Loire',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/claire-fontaine',
        facebook: 'https://facebook.com/claire.fontaine',
        twitter: 'https://twitter.com/clairefontaine'
      }
    },
    {
      id: 6,
      name: 'Lucas Bernard',
      specialty: 'Psychomotricien',
      experience: '9 ans',
      photo: 'https://i.pravatar.cc/400?img=45',
      description: 'Travaille sur la coordination et les troubles du comportement.',
      rating: 4.6,
      location: 'Bordeaux, Nouvelle-Aquitaine',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/lucas-bernard',
        facebook: 'https://facebook.com/lucas.bernard'
      }
    },
    {
      id: 7,
      name: 'Isabelle Dubreuil',
      specialty: 'Éducatrice Montessori',
      experience: '6 ans',
      photo: 'https://i.pravatar.cc/400?img=55',
      description: 'Accompagnement pédagogique personnalisé pour enfants atypiques.',
      rating: 4.8,
      location: 'Strasbourg, Grand Est',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/isabelle-dubreuil',
        facebook: 'https://facebook.com/isabelle.dubreuil',
        twitter: 'https://twitter.com/isabelledubreuil'
      }
    },
    {
      id: 8,
      name: 'Nicolas Petit',
      specialty: 'Orthophoniste',
      experience: '11 ans',
      photo: 'https://i.pravatar.cc/400?img=65',
      description: 'Spécialisé dans le langage et la communication non verbale.',
      rating: 4.9,
      location: 'Nice, Provence-Alpes-Côte d\'Azur',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/nicolas-petit',
        facebook: 'https://facebook.com/nicolas.petit'
      }
    },
    {
      id: 9,
      name: 'Emilie Caron',
      specialty: 'Psychologue',
      experience: '14 ans',
      photo: 'https://i.pravatar.cc/400?img=75',
      description: 'Soutien psychologique, gestion des émotions et guidance parentale.',
      rating: 5.0,
      location: 'Lille, Hauts-de-France',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/emilie-caron',
        facebook: 'https://facebook.com/emilie.caron',
        twitter: 'https://twitter.com/emiliecaron'
      }
    }
  ];
  

  filteredProfiles = [...this.avsProfiles];

  filterProfiles() {
    this.filteredProfiles = this.avsProfiles.filter(profile => {
      const matchesSearch = profile.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        profile.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesSpecialty = this.selectedSpecialty === 'all' || profile.specialty === this.selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }

  onSearch(event: any) {
    this.searchTerm = event.target.value;
    this.filterProfiles();
  }

  onSpecialtyChange(event: any) {
    this.selectedSpecialty = event.target.value;
    this.filterProfiles();
  }

  contactProfile(profile: any) {
    // Simuler l'ouverture d'un formulaire de contact
    this.modalService.info(
      `Email: ${profile.name.toLowerCase().replace(' ', '.')}@petitpas.com\nTéléphone: +33 1 XX XX XX XX`,
      `Contact - ${profile.name}`
    );
  }

  viewCV(profile: any) {
    // Generate star rating HTML
    const fullStars = Math.floor(profile.rating);
    const hasHalfStar = profile.rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    for (let i = 0; i < fullStars; i++) {
      starsHTML += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
      starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
      starsHTML += '<i class="far fa-star"></i>';
    }

    // Generate social media links HTML
    let socialHTML = '';
    if (profile.socialMedia) {
      if (profile.socialMedia.linkedin) {
        socialHTML += `<a href="${profile.socialMedia.linkedin}" target="_blank" rel="noopener noreferrer" class="social-link linkedin"><i class="fab fa-linkedin"></i></a>`;
      }
      if (profile.socialMedia.facebook) {
        socialHTML += `<a href="${profile.socialMedia.facebook}" target="_blank" rel="noopener noreferrer" class="social-link facebook"><i class="fab fa-facebook"></i></a>`;
      }
      if (profile.socialMedia.twitter) {
        socialHTML += `<a href="${profile.socialMedia.twitter}" target="_blank" rel="noopener noreferrer" class="social-link twitter"><i class="fab fa-twitter"></i></a>`;
      }
    }

    const cvHTML = `
      <div class="cv-modal-content">
        <div class="cv-header">
          <div class="cv-image-wrapper">
            <img src="${profile.photo}" alt="${profile.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="cv-image-fallback" style="display: none;">
              <span>${profile.name.charAt(0)}</span>
            </div>
          </div>
          <div class="cv-header-info">
            <h3 class="cv-name">${profile.name}</h3>
            <div class="cv-specialty">
              <i class="fas fa-briefcase"></i>
              <span>${profile.specialty}</span>
            </div>
          </div>
        </div>
        
        <div class="cv-details">
          <div class="cv-detail-item">
            <div class="cv-detail-icon">
              <i class="fas fa-clock"></i>
            </div>
            <div class="cv-detail-content">
              <div class="cv-detail-label">Expérience</div>
              <div class="cv-detail-value">${profile.experience}</div>
            </div>
          </div>
          
          <div class="cv-detail-item">
            <div class="cv-detail-icon">
              <i class="fas fa-map-marker-alt"></i>
            </div>
            <div class="cv-detail-content">
              <div class="cv-detail-label">Localisation</div>
              <div class="cv-detail-value">${profile.location || 'Non spécifiée'}</div>
            </div>
          </div>
        </div>

        <div class="cv-description">
          <h4><i class="fas fa-info-circle"></i> À propos</h4>
          <p>${profile.description}</p>
        </div>

        <div class="cv-rating">
          <h4><i class="fas fa-star"></i> Note / Avis</h4>
          <div class="cv-rating-stars">
            ${starsHTML}
            <span class="cv-rating-value">${profile.rating}/5</span>
          </div>
        </div>

        ${socialHTML ? `
        <div class="cv-social">
          <h4><i class="fas fa-share-alt"></i> Réseaux sociaux</h4>
          <div class="cv-social-links">
            ${socialHTML}
          </div>
        </div>
        ` : ''}
      </div>
    `;

    this.modalService.show({
      title: `CV de ${profile.name}`,
      message: cvHTML,
      type: 'info'
    });
  }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      // Vérifier la taille du fichier (max 50MB)
      if (file.size > 50 * 1024 * 1024) {
        this.modalService.error('Le fichier est trop volumineux. Taille maximale: 50MB', 'Erreur de taille');
        return;
      }
      
      // Vérifier le type de fichier
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'video/mp4'];
      if (!allowedTypes.includes(file.type)) {
        this.modalService.error('Type de fichier non autorisé. Formats acceptés: PDF, DOCX, MP4', 'Format non autorisé');
        return;
      }
      
      this.modalService.success(
        `Fichier "${file.name}" sélectionné avec succès!\nTaille: ${(file.size / 1024 / 1024).toFixed(2)} MB\n\n(Le téléchargement sera disponible dans une version complète)`,
        'Fichier sélectionné'
      );
    }
  }

  triggerFileInput() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.pdf,.docx,.mp4';
    fileInput.onchange = (e: any) => this.onFileSelect(e);
    fileInput.click();
  }
}
