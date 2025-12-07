import { Component, OnInit } from '@angular/core';
import { ModalService } from '../../services/modal.service';

interface SoundItem {
  id: number;
  name: string;
  audioFile: string;
  imageUrl: string;
  color: string;
  category: 'animal' | 'objet' | 'chanson' | 'phrase';
}

interface GameProgress {
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  currentStreak: number;
  bestStreak: number;
  lastPlayed: Date | null;
}

@Component({
  selector: 'app-enfants',
  templateUrl: './enfants.component.html',
  styleUrl: './enfants.component.scss'
})
export class EnfantsComponent implements OnInit {
  activeActivity: string = 'menu'; // menu, sound-game, memory-game, meals, tracker

  // Écoute et Trouve - Game Data
  currentSoundItem: SoundItem | null = null;
  selectedAnswer: SoundItem | null = null;
  isPlaying: boolean = false;
  showFeedback: boolean = false;
  feedbackType: 'success' | 'error' | null = null;
  feedbackMessage: string = '';
  audioElement: HTMLAudioElement | null = null;
  canSelectAnswer: boolean = false;
  imageOptions: SoundItem[] = [];
  
  // Progress Tracking
  gameProgress: GameProgress = {
    totalQuestions: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastPlayed: null
  };

  /**
   * Base de données des sons pour le jeu "Écoute et Trouve"
   * 
   * Pour ajouter un nouveau son :
   * 1. Ajoutez une entrée dans ce tableau avec :
   *    - id: un numéro unique
   *    - name: le nom du son (sera prononcé par synthèse vocale si le fichier audio n'existe pas)
   *    - audioFile: chemin vers le fichier audio (ex: 'assets/sounds/monSon.mp3')
   *    - imageUrl: chemin vers l'image (ex: 'assets/images/monImage.png')
   *    - color: couleur hexadécimale pour la bordure (ex: '#FF6B9D')
   *    - category: 'animal' | 'objet' | 'chanson' | 'phrase'
   * 
   * 2. Ajoutez l'icône correspondante dans iconMap ci-dessous pour le fallback visuel
   * 
   * Note: Si les fichiers audio/images n'existent pas, le jeu utilisera automatiquement
   * la synthèse vocale pour les sons et les icônes Font Awesome pour les images.
   */
  soundItems: SoundItem[] = [
    { id: 1, name: 'Chat', audioFile: 'assets/sounds/cat.mp3', imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop&fm=png', color: '#FF6B9D', category: 'animal' },
    { id: 2, name: 'Chien', audioFile: 'assets/sounds/dog.mp3', imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&fm=png', color: '#4ECDC4', category: 'animal' },
    { id: 3, name: 'Oiseau', audioFile: 'assets/sounds/bird.mp3', imageUrl: 'https://images.unsplash.com/photo-1444464666167-7aa4c69e5a5d?w=400&h=400&fit=crop&fm=png', color: '#FFE66D', category: 'animal' },
    { id: 4, name: 'Lion', audioFile: 'assets/sounds/lion.mp3', imageUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=400&fit=crop&fm=png', color: '#FFA07A', category: 'animal' },
    { id: 5, name: 'Voiture', audioFile: 'assets/sounds/car.mp3', imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=400&fit=crop&fm=png', color: '#95E1D3', category: 'objet' },
    { id: 6, name: 'Train', audioFile: 'assets/sounds/train.mp3', imageUrl: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=400&h=400&fit=crop&fm=png', color: '#F38181', category: 'objet' },
    { id: 7, name: 'Piano', audioFile: 'assets/sounds/piano.mp3', imageUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=400&fit=crop&fm=png', color: '#AA96DA', category: 'objet' },
    { id: 8, name: 'Bonjour', audioFile: 'assets/sounds/bonjour.mp3', imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop&fm=png', color: '#C7CEEA', category: 'phrase' },
    { id: 9, name: 'Merci', audioFile: 'assets/sounds/merci.mp3', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&fm=png', color: '#FFB6C1', category: 'phrase' },
    { id: 10, name: 'Au revoir', audioFile: 'assets/sounds/aurevoir.mp3', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&fm=png', color: '#FFD93D', category: 'phrase' }
  ];

  /**
   * Mapping des icônes utilisées comme fallback visuel si les images ne sont pas disponibles
   * Ajoutez ici l'icône correspondant à chaque nom de son
   */
  iconMap: { [key: string]: string } = {
    'Chat': 'fa-cat',
    'Chien': 'fa-dog',
    'Oiseau': 'fa-dove',
    'Lion': 'fa-paw',
    'Voiture': 'fa-car',
    'Train': 'fa-train',
    'Piano': 'fa-music',
    'Bonjour': 'fa-hand',
    'Merci': 'fa-hands-praying',
    'Au revoir': 'fa-hand'
  };

  getIconForItem(name: string): string {
    return this.iconMap[name] || 'fa-music';
  }

  handleImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    if (img) {
      img.style.display = 'none';
      const fallback = img.nextElementSibling as HTMLElement;
      if (fallback) {
        fallback.style.display = 'flex';
      }
    }
  }

  // Memory Game Data
  cards: any[] = [];
  flippedCards: any[] = [];
  matchedPairs: number = 0;
  difficulty: 'easy' | 'medium' | 'hard' = 'easy';
  gameStartTime: number = 0;
  attempts: number = 0;
  score: number = 0;
  gameInProgress: boolean = false;
  totalPairs: number = 0;

  // Meals Data
  weeklyMeals: any[] = [];
  selectedDayMeals: any = null;

  constructor(private modalService: ModalService) {
    this.initializeWeeklyMeals();
    this.loadProgress();
  }

  ngOnInit() {
    if (this.activeActivity === 'sound-game') {
      this.startNewRound();
    }
  }

  selectActivity(activity: string) {
    // Stop any playing audio when switching activities
    this.stopAllAudio();
    
    this.activeActivity = activity;
    if (activity === 'memory-game') {
      // Reset game state but don't initialize until difficulty is selected
      this.gameInProgress = false;
      this.matchedPairs = 0;
      this.cards = [];
      this.score = 0;
      this.attempts = 0;
    } else if (activity === 'sound-game') {
      this.startNewRound();
    }
  }

  selectDifficulty(level: 'easy' | 'medium' | 'hard') {
    this.difficulty = level;
    this.initializeMemoryGame();
  }

  // Écoute et Trouve - Game Logic
  startNewRound() {
    // Stop any playing audio when starting a new round
    this.stopAllAudio();
    
    this.selectedAnswer = null;
    this.showFeedback = false;
    this.canSelectAnswer = false;
    this.feedbackType = null;
    
    // Sélectionner un son aléatoire
    const randomIndex = Math.floor(Math.random() * this.soundItems.length);
    this.currentSoundItem = this.soundItems[randomIndex];
    
    // Créer des options avec le bon élément et 3 autres aléatoires
    const otherItems = this.soundItems
      .filter(item => item.id !== this.currentSoundItem!.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    
    this.imageOptions = [this.currentSoundItem, ...otherItems]
      .sort(() => Math.random() - 0.5);
  }

  stopAllAudio() {
    // Stop HTMLAudioElement if playing
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
      this.audioElement = null;
    }
    
    // Stop speech synthesis if speaking
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    
    this.isPlaying = false;
  }

  playSound() {
    // If already playing, stop and return (toggle behavior)
    if (this.isPlaying) {
      this.stopAllAudio();
      return;
    }
    
    if (!this.currentSoundItem) return;
    
    // Stop any currently playing audio first
    this.stopAllAudio();
    
    this.isPlaying = true;
    
    // Utiliser l'API Web Speech pour générer un son si le fichier audio n'existe pas
    // Pour la démo, on simule avec un délai
    try {
      // Essayer de charger le fichier audio
      this.audioElement = new Audio(this.currentSoundItem.audioFile);
      this.audioElement.onended = () => {
        this.isPlaying = false;
        this.canSelectAnswer = true;
      };
      this.audioElement.onerror = () => {
        // Si le fichier n'existe pas, utiliser la synthèse vocale
        this.playTextToSpeech(this.currentSoundItem!.name);
      };
      this.audioElement.play().catch(() => {
        // Fallback vers synthèse vocale
        this.playTextToSpeech(this.currentSoundItem!.name);
      });
    } catch (error) {
      // Fallback vers synthèse vocale
      this.playTextToSpeech(this.currentSoundItem.name);
    }
  }

  playTextToSpeech(text: string) {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'fr-FR';
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      utterance.onend = () => {
        this.isPlaying = false;
        this.canSelectAnswer = true;
      };
      speechSynthesis.speak(utterance);
    } else {
      // Fallback si pas de support
      setTimeout(() => {
        this.isPlaying = false;
        this.canSelectAnswer = true;
      }, 2000);
    }
  }

  selectAnswer(item: SoundItem) {
    // Stop any playing audio when user clicks on an image
    this.stopAllAudio();
    
    if (!this.canSelectAnswer || this.showFeedback) return;
    
    this.selectedAnswer = item;
    this.showFeedback = true;
    this.gameProgress.totalQuestions++;
    
    if (item.id === this.currentSoundItem!.id) {
      // Bonne réponse
      this.feedbackType = 'success';
      this.feedbackMessage = 'Bravo ! C\'est correct !';
      this.gameProgress.correctAnswers++;
      this.gameProgress.currentStreak++;
      if (this.gameProgress.currentStreak > this.gameProgress.bestStreak) {
        this.gameProgress.bestStreak = this.gameProgress.currentStreak;
      }
      
      // Jouer un son de succès
      this.playSuccessSound();
      
      // Passer au suivant après 2 secondes
      setTimeout(() => {
        this.startNewRound();
      }, 2500);
    } else {
      // Mauvaise réponse
      this.feedbackType = 'error';
      this.feedbackMessage = 'Essaie encore !';
      this.gameProgress.incorrectAnswers++;
      this.gameProgress.currentStreak = 0;
      
      // Jouer un son d'erreur doux
      this.playErrorSound();
      
      // Permettre de réessayer après 2 secondes
      setTimeout(() => {
        this.showFeedback = false;
        this.selectedAnswer = null;
      }, 2000);
    }
    
    this.saveProgress();
  }

  playSuccessSound() {
    // Créer un son de succès avec Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 523.25; // Do
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }

  playErrorSound() {
    // Son d'erreur doux
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 200;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  }

  getAccuracy(): number {
    if (this.gameProgress.totalQuestions === 0) return 0;
    return Math.round((this.gameProgress.correctAnswers / this.gameProgress.totalQuestions) * 100);
  }

  saveProgress() {
    this.gameProgress.lastPlayed = new Date();
    localStorage.setItem('ecouteTrouveProgress', JSON.stringify(this.gameProgress));
  }

  loadProgress() {
    const saved = localStorage.getItem('ecouteTrouveProgress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.gameProgress = { ...this.gameProgress, ...parsed };
        if (parsed.lastPlayed) {
          this.gameProgress.lastPlayed = new Date(parsed.lastPlayed);
        }
      } catch (e) {
        console.error('Error loading progress:', e);
      }
    }
  }

  resetProgress() {
    this.modalService.confirm(
      'Voulez-vous réinitialiser tous les progrès ?',
      'Réinitialiser les progrès',
      () => {
        this.gameProgress = {
          totalQuestions: 0,
          correctAnswers: 0,
          incorrectAnswers: 0,
          currentStreak: 0,
          bestStreak: 0,
          lastPlayed: null
        };
        localStorage.removeItem('ecouteTrouveProgress');
      }
    );
  }

  // Memory Game Logic
  initializeMemoryGame() {
    // Determine number of pairs based on difficulty
    let numPairs: number;
    switch (this.difficulty) {
      case 'easy':
        numPairs = 4;
        break;
      case 'medium':
        numPairs = 6;
        break;
      case 'hard':
        numPairs = 8;
        break;
    }
    this.totalPairs = numPairs;

    // Child-friendly, visually distinct icons with clear colors
    const allIcons = [
      'fa-heart',      // Red heart
      'fa-star',       // Yellow star
      'fa-sun',        // Yellow sun
      'fa-moon',       // Blue moon
      'fa-cat',        // Cat
      'fa-dog',        // Dog
      'fa-fish',       // Fish
      'fa-bird',       // Bird
      'fa-car',        // Car
      'fa-bicycle',    // Bicycle
      'fa-tree',       // Tree
      'fa-flower'      // Flower
    ];

    // Select icons based on difficulty
    const selectedIcons = allIcons.slice(0, numPairs);
    const icons = [...selectedIcons, ...selectedIcons]; // Create pairs

    this.cards = icons
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({ id: index, content: icon, flipped: false, matched: false }));
    this.matchedPairs = 0;
    this.attempts = 0;
    this.score = 0;
    this.gameStartTime = Date.now();
    this.gameInProgress = true;
  }

  flipCard(card: any) {
    if (card.flipped || card.matched || this.flippedCards.length >= 2 || !this.gameInProgress) return;

    card.flipped = true;
    this.flippedCards.push(card);

    if (this.flippedCards.length === 2) {
      this.attempts++;
      setTimeout(() => this.checkMatch(), 1000);
    }
  }

  checkMatch() {
    const [card1, card2] = this.flippedCards;
    if (card1.content === card2.content) {
      card1.matched = true;
      card2.matched = true;
      this.matchedPairs++;
      this.updateScore(true);
      
      // Check if game is complete
      if (this.matchedPairs === this.totalPairs) {
        this.gameInProgress = false;
        this.calculateFinalScore();
      }
    } else {
      card1.flipped = false;
      card2.flipped = false;
      this.updateScore(false);
    }
    this.flippedCards = [];
  }

  updateScore(isMatch: boolean) {
    // Score increases with correct matches
    // Decreases with time and attempts
    if (isMatch) {
      const timeElapsed = (Date.now() - this.gameStartTime) / 1000; // in seconds
      const baseScore = 100;
      const timeBonus = Math.max(0, 300 - timeElapsed); // Bonus for speed
      const attemptPenalty = this.attempts * 10;
      this.score = Math.max(0, baseScore + timeBonus - attemptPenalty);
    }
  }

  calculateFinalScore() {
    const timeElapsed = (Date.now() - this.gameStartTime) / 1000;
    const timeBonus = Math.max(0, 500 - timeElapsed);
    const attemptPenalty = this.attempts * 15;
    const matchBonus = this.matchedPairs * 50;
    
    this.score = Math.max(0, matchBonus + timeBonus - attemptPenalty);
    
    // Save best score for this difficulty
    this.saveBestScore();
  }

  saveBestScore() {
    const key = `memoryGameBestScore_${this.difficulty}`;
    const currentBest = localStorage.getItem(key);
    const bestScore = currentBest ? parseInt(currentBest, 10) : 0;
    if (this.score > bestScore) {
      localStorage.setItem(key, this.score.toString());
    }
  }

  getBestScore(): number {
    const key = `memoryGameBestScore_${this.difficulty}`;
    const best = localStorage.getItem(key);
    return best ? parseInt(best, 10) : 0;
  }

  // Weekly Meals Logic
  initializeWeeklyMeals() {
    const today = new Date();
    const currentDay = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const monday = new Date(today);
    // Get Monday of current week
    const dayOffset = currentDay === 0 ? -6 : 1 - currentDay;
    monday.setDate(today.getDate() + dayOffset);

    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
    this.weeklyMeals = [];

    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      
      this.weeklyMeals.push({
        dayName: days[i],
        date: date,
        dateStr: date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }),
        meals: {
          petitDejeuner: {
            name: this.getMealName('petitDejeuner', i),
            image: this.getMealImage('petitDejeuner', i)
          },
          dejeuner: {
            name: this.getMealName('dejeuner', i),
            image: this.getMealImage('dejeuner', i)
          },
          diner: {
            name: this.getMealName('diner', i),
            image: this.getMealImage('diner', i)
          }
        }
      });
    }
  }

  getMealImage(mealType: string, dayIndex: number): string {
    // High-quality images from Unsplash
    // Using specific image IDs for reliability and consistent quality
    // Format: w=400&h=400&fit=crop&q=90 ensures high quality and proper sizing
    const imageMap: { [key: string]: string[] } = {
      petitDejeuner: [
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&q=90', // Bread and jam
        'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=400&fit=crop&q=90', // Cereal
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop&q=90', // Yogurt and fruits
        'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop&q=90', // Bread and butter
        'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=400&fit=crop&q=90', // Fruits and cookies
        'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop&q=90', // Bread and honey
        'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=400&fit=crop&q=90'  // Cereal and banana
      ],
      dejeuner: [
        'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&h=400&fit=crop&q=90', // Pasta with tomatoes
        'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=400&fit=crop&q=90', // Rice and chicken
        'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop&q=90', // Mashed potatoes and ham
        'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&h=400&fit=crop&q=90', // Pasta with cheese
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop&q=90', // Rice and vegetables
        'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop&q=90', // Mashed potatoes and fish
        'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&h=400&fit=crop&q=90'  // Pasta with vegetables
      ],
      diner: [
        'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=400&fit=crop&q=90', // Soup and bread
        'https://images.unsplash.com/photo-1615367423057-02790b3b3e94?w=400&h=400&fit=crop&q=90', // Omelette and salad
        'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop&q=90', // Mashed potatoes and meat
        'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=400&fit=crop&q=90', // Soup and cheese
        'https://images.unsplash.com/photo-1615367423057-02790b3b3e94?w=400&h=400&fit=crop&q=90', // Omelette and vegetables
        'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop&q=90', // Mashed potatoes and vegetables
        'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=400&fit=crop&q=90'  // Soup and vegetables
      ]
    };
    return imageMap[mealType]?.[dayIndex] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop&q=90';
  }

  getMealName(mealType: string, dayIndex: number): string {
    // Simple meal names adapted for autistic children
    const meals: { [key: string]: string[] } = {
      petitDejeuner: [
        'Pain et Confiture',
        'Céréales et Lait',
        'Yaourt et Fruits',
        'Pain et Beurre',
        'Compote et Biscuit',
        'Pain et Miel',
        'Céréales et Banane'
      ],
      dejeuner: [
        'Pâtes et Tomates',
        'Riz et Poulet',
        'Purée et Jambon',
        'Pâtes et Fromage',
        'Riz et Légumes',
        'Purée et Poisson',
        'Pâtes et Légumes'
      ],
      diner: [
        'Soupe et Pain',
        'Omelette et Salade',
        'Purée et Viande',
        'Soupe et Fromage',
        'Omelette et Légumes',
        'Purée et Légumes',
        'Soupe et Légumes'
      ]
    };
    return meals[mealType]?.[dayIndex] || 'Repas';
  }

  openMealModal(dayMeals: any) {
    this.selectedDayMeals = dayMeals;
    // Create custom modal content
    const mealContent = this.createMealModalContent(dayMeals);
    this.modalService.show({
      title: `Repas du ${dayMeals.dayName} ${dayMeals.dateStr}`,
      message: mealContent,
      type: 'info',
      animation: 'calm'
    });
  }

  createMealModalContent(dayMeals: any): string {
    return `
      <div class="meal-modal-content">
        <div class="meal-item">
          <h3>Petit déjeuner</h3>
          <div class="meal-image-wrapper">
            <img 
              src="${dayMeals.meals.petitDejeuner.image}" 
              alt="${dayMeals.meals.petitDejeuner.name}"
              loading="lazy"
              onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="meal-fallback" style="display:none;"><i class="fas fa-coffee"></i></div>
          </div>
          <p>${dayMeals.meals.petitDejeuner.name}</p>
        </div>
        <div class="meal-item">
          <h3>Déjeuner</h3>
          <div class="meal-image-wrapper">
            <img 
              src="${dayMeals.meals.dejeuner.image}" 
              alt="${dayMeals.meals.dejeuner.name}"
              loading="lazy"
              onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="meal-fallback" style="display:none;"><i class="fas fa-utensils"></i></div>
          </div>
          <p>${dayMeals.meals.dejeuner.name}</p>
        </div>
        <div class="meal-item">
          <h3>Dîner</h3>
          <div class="meal-image-wrapper">
            <img 
              src="${dayMeals.meals.diner.image}" 
              alt="${dayMeals.meals.diner.name}"
              loading="lazy"
              onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="meal-fallback" style="display:none;"><i class="fas fa-bowl-food"></i></div>
          </div>
          <p>${dayMeals.meals.diner.name}</p>
        </div>
      </div>
    `;
  }
}
