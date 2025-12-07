import { Component } from '@angular/core';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-parents',
  templateUrl: './parents.component.html',
  styleUrl: './parents.component.scss'
})
export class ParentsComponent {
  activeTab: string = 'info';

  constructor(private modalService: ModalService) {}

  viewFile(fileName: string) {
    // Ouvrir le PDF dans un nouvel onglet
    const encodedFileName = encodeURIComponent(fileName);
    window.open(`assets/files/${encodedFileName}`, '_blank');
  }

  downloadFile(fileName: string) {
    // Encoder le nom du fichier pour gérer les espaces et caractères spéciaux
    const encodedFileName = encodeURIComponent(fileName);
    const link = document.createElement('a');
    link.href = `assets/files/${encodedFileName}`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Afficher un message de confirmation
    this.modalService.success(
      `Téléchargement de "${fileName}" démarré.`,
      'Téléchargement'
    );
  }
}
