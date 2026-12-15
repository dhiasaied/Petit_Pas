# Petit Pas

> A caring digital space for autistic children, their families and professionals.

## Overview

Petit Pas is a French-language Angular application designed to support autistic children, their parents and the professionals who accompany them. It offers playful activities, practical resources, a structured schedule generator and progress monitoring.

The application runs in the browser with demonstration data. Its schedules and recommendations come from local rules and do not replace professional medical or educational advice.

## Project Objectives

- Offer children calm and encouraging learning activities.
- Help parents organise predictable daily routines.
- Make resources and professional profiles easier to find.
- Present progress indicators in an understandable way.

## Features

### Children

- Listen and Find sound recognition game
- Memory activity with difficulty levels
- Meal activity
- Progress and best scores saved in the browser

### Families

- Parent space with viewable and downloadable guides
- Schedule generator based on the TEACCH approach
- Resources, articles and institutions

### Professionals

- Directory searchable by specialty
- Contact and CV actions

### Monitoring

- Weekly measures for concentration, language, anxiety and autonomy
- Detected weaknesses and suggested recommendations
- Printable results

### Account

- Login, registration and password recovery interfaces
- Parent, child and professional roles

## Technologies Used

| Technology | Usage |
|---|---|
| Angular 17.3 | Front-end application framework |
| TypeScript 5.4 | Programming language |
| RxJS 7.8 | Reactive data streams |
| Web Speech API | Spoken instructions |
| Web Audio API | Game sounds |
| Angular SSR and Express | Server-side rendering |
| localStorage | Game progress and scores |

## UI/UX Design

The design is soft and reassuring, with turquoise `#4ECDC4`, violet `#7E57C2` and cyan accents. Large visual activities, simple language and gentle animations support accessibility. Dialogs provide keyboard handling, sound replay and a simplified text option, and reduced-motion preferences are respected.

## Project Architecture

Pages are separated by audience and activity, while the navigation bar, footer and modal are shared components. `ModalService` coordinates dialogs and `ValidationService` centralises form rules. The schedule and progress logic runs directly in the browser.

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) 18.13 or later, or 20.9 or later
- npm (installed with Node.js)
- Git

### Setup

```bash
git clone https://github.com/dhiasaied/Petit_Pas.git
cd Petit_Pas/Petit_Pas
npm install
```

## Getting Started

Start the development server:

```bash
npm start
```

Open `http://localhost:4200/`. The page reloads when a source file changes.

Create a production build in `dist/`:

```bash
npm run build
```

Run the unit tests with Karma and Jasmine:

```bash
npm test
```

## Project Structure

```text
Petit_Pas/
├── src/app/components/        # Navigation, footer and modal
├── src/app/pages/enfants/     # Children’s activities
├── src/app/pages/parents/     # Parent space
├── src/app/pages/avs/         # Professional directory
├── src/app/pages/planning/    # Schedule generator
├── src/app/pages/suivi/       # Progress monitoring
├── src/app/pages/ressources/  # Resources
├── src/app/services/          # Modal, validation and data services
├── src/assets/files/          # Downloadable PDF guides
└── server.ts                  # Express server for SSR
```

## Configuration

No API key or environment file is required. Speech availability and voices depend on the browser. Build options are located in `angular.json`, and downloadable guides in `src/assets/files/`.

## Screenshots & Preview

Screenshots have not been added to this repository yet. To preview the project, run it locally as described in [Getting Started](#getting-started).

## Video Presentation

No video presentation is currently available for this project.

## Performance & Optimization

- Images use native lazy loading where appropriate.
- Activities and schedules run locally without API requests.
- Angular production builds optimise the application bundle.

## Responsive Design

Layouts adapt at 480, 600, 768 and 968 pixels, with specific styles for touch devices.

## Security

Forms validate email addresses, passwords, names, times and numeric ranges. Authentication is simulated and is not suitable for sensitive information. Any future handling of children’s data should use a secure back end, explicit consent and appropriate privacy safeguards.

## Future Improvements

- Add secure family and professional accounts.
- Store progress with explicit consent and strict access control.
- Expand the activities and accessibility options.
- Validate educational content with qualified professionals.

## Author

**Dhia Eddine Saied** - Full Stack Developer and UI/UX Designer

- GitHub: [@dhiasaied](https://github.com/dhiasaied)
- LinkedIn: [saied-dhia](https://www.linkedin.com/in/saied-dhia/)
- TikTok: [@devdhia](https://www.tiktok.com/@devdhia)

## License

© Dhia Eddine Saied — All Rights Reserved.
