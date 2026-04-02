# Fonctionnalités à Implémenter pour l'Application de Minuterie Pomodoro

Basé sur le document d'architecture (`architecture.md`) et l'état actuel du projet (où seul un fichier `app.py` vide existe dans le dossier `1.pomodoro/`), voici une liste complète des fonctionnalités à implémenter pour créer l'application de minuterie Pomodoro. J'ai organisé les fonctionnalités par couche et composant, en indiquant leur statut actuel (rien n'est encore implémenté).

## 1. Structure du Projet et Fichiers de Base
- **Créer la structure de dossiers** : `templates/`, `static/css/`, `static/js/`, `static/assets/`.
- **Fichier `requirements.txt`** : Lister les dépendances Python (Flask, Flask-Login, etc.).
- **Fichier `static/assets/bell.mp3`** : Ajouter un fichier audio pour les alertes sonores.

## 2. Couche Backend (Flask)
- **Point d'entrée Flask (`app.py`)** :
  - Configurer l'application Flask.
  - Route `GET /` pour servir `index.html`.
  - Servir les ressources statiques (CSS, JS, assets).
- **APIs optionnelles** :
  - `POST /api/save-settings` : Sauvegarder les paramètres utilisateur.
  - `GET /api/load-settings` : Charger les paramètres utilisateur.
- **Authentification et sessions** :
  - Intégrer Flask-Login pour la gestion des utilisateurs.
- **Persistance des données** :
  - Base de données SQLite ou PostgreSQL pour stocker les sessions complétées, le temps total de focus et l'historique.
  - Fonctionnalités d'analyse de l'historique (statistiques des sessions).

## 3. Couche Frontend (HTML/CSS/JavaScript)
- **Interface utilisateur (`templates/index.html`)** :
  - Affichage du minuteur (format MM:SS).
  - Affichage du mode actuel (Focus / Pause courte / Pause longue).
  - Contrôles : Boutons Start / Pause / Reset.
  - Indicateur de progression des sessions (compteur de cycles).
  - Paramètres : Durées configurables (focus, pauses), basculement auto-start.
  - Alertes sonores et notifications push web.
- **Stylisation (`static/css/styles.css`)** :
  - Design responsive et convivial pour l'interface.
- **Logique JavaScript (`static/js/timer.js`)** :
  - Gestion d'état : Variables `state` (mode, remainingSec, running, cycleCount) et `settings` (focusMin, shortBreakMin, longBreakMin, autoStartNext).
  - Boucle principale : Utiliser `setInterval(1000)` pour décrémenter le temps restant.
  - Transitions : Changer de mode automatiquement quand `remainingSec === 0`.
  - Interactions DOM : Mettre à jour l'affichage en temps réel.
  - Gestion des événements : Cliques sur les boutons, changements de paramètres.
  - Alertes : Jouer le son `bell.mp3` et envoyer des notifications push à la fin des sessions.

## Fonctionnalités Avancées (Optionnelles mais Recommandées)
- **Persistance côté client** : Sauvegarder les paramètres dans le localStorage du navigateur.
- **Notifications push** : Intégrer l'API Notifications du navigateur pour les alertes.
- **Analyse et rapports** : Page ou section pour visualiser les statistiques (temps total, sessions par jour, etc.).
- **Thèmes personnalisables** : Options pour changer l'apparence (couleurs, thèmes sombre/clair).

Toutes ces fonctionnalités sont dérivées directement du document d'architecture. Rien n'est encore codé, donc l'implémentation complète est nécessaire pour une application fonctionnelle.