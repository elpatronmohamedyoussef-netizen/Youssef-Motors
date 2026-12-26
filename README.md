# Youssef Motors - Site E-Commerce Prestige (1,850 Véhicules)

Site web moderne, rapide et ultra-complet pour concessionnaire automobile et moto de prestige, réalisé en **HTML5 sémantique, CSS3 moderne et Vanilla JavaScript pur** (zéro framework, zéro build, zéro dépendance Node.js).

## 🚀 Exécution Locale Immédiate

Aucune installation de Node.js, npm ou serveur backend n'est requise !

### Option 1 : Ouverture directe dans le navigateur
Double-cliquez simplement sur `index.html` ou ouvrez-le avec votre navigateur favori (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).

### Option 2 : Avec une extension de serveur local (VS Code / Antigravity / Live Server)
Si vous utilisez l'IDE Antigravity ou VS Code, faites un clic droit sur `index.html` et sélectionnez **"Open with Live Server"**.

---

## 📁 Arborescence du Projet

```text
projet-opus/
│
├── index.html            # Page d'accueil : Hero, Véhicule du jour, Nouveautés, Engagements
├── catalog.html          # Catalogue officiel : 1,850 véhicules, filtres multi-critères, pagination
├── simulation.html       # Simulateur LOA & Crédit Prestige : Calcul mensualités en temps réel
├── services.html         # Services & Conciergerie : Mandat de recherche, inspection, livraison
├── about.html            # À Propos : Histoire de la maison, chiffres clés, showroom Champs-Élysées
├── contact.html          # Contact & Devis : Formulaire réactif, coordonnées VIP
│
├── css/
│   ├── style.css         # Styles principaux : Thème Slate 950 & Amber 400, cartes, modales
│   └── responsive.css    # Adaptations mobiles et tablettes, barre de navigation mobile
│
├── js/
│   ├── data.js           # Catalogue des 1,850 véhicules certifiés et dictionnaires HD
│   ├── icons.js          # Gestionnaire d'icônes SVG haute définition (100% autonome hors-ligne)
│   ├── animations.js     # Notifications Toast dynamiques et gestion des animations
│   ├── navigation.js     # Gestion des liens actifs et passage de filtres par URL
│   └── main.js           # Cœur fonctionnel : cartes, modales, filtres, pagination, simulateur
│
└── assets/
    ├── icons/            # Icônes vectorielles SVG autonomes
    ├── images/           # Espace pour images locales
    └── fonts/            # Espace pour typographies locales
```

---

## ✨ Fonctionnalités Converties & Enrichies

1. **Catalogue complet de 1,850 Véhicules** :
   - 250 Voitures Neuves
   - 300 Voitures d'Occasion
   - 600 Motos Neuves
   - 700 Motos d'Occasion
2. **Système de Filtres Multi-critères en Temps Réel** :
   - Recherche textuelle par marque ou modèle avec bouton d'effacement rapide
   - Tri intelligent (plus récent, prix croissant, prix décroissant, kilométrage faible)
   - Filtrage par Type (Tous, Voitures, Motos)
   - Filtrage par Condition (Tous, Neufs, Occasion)
   - Sélecteur dynamique de marques (Porsche, Ferrari, BMW, Ducati, etc.)
   - Sélecteur de gammes (Luxe/Sport, Premium, Entrée de gamme)
   - Sliders de prix max et de kilométrage max avec valeur affichée en direct
   - Bouton de réinitialisation instantanée
3. **Pagination Numérique Avancée** :
   - 24 véhicules par page
   - Boutons Précédent / Suivant avec désactivation automatique aux bornes
   - Indicateur exact : "Affichage de X à Y sur Z résultats"
4. **Modale Fiche Détaillée** :
   - Galerie photo interactive avec changement d'image principale au clic sur les miniatures
   - Fiche technique complète (Année, Kilométrage, Puissance, Transmission, Carburant, Moteur)
   - Estimation LOA mensuelle
   - Description et liste des équipements certifiés
5. **Modale Réservation / Essai Privé** :
   - Formulaire pré-rempli avec le véhicule sélectionné
   - Confirmation instantanée par notification Toast dorée animée
6. **Simulateur de Financement LOA & Crédit Prestige** :
   - Choix du véhicule dans le catalogue
   - Curseur d'apport initial dynamique (borné à 50% de la valeur)
   - Sélecteur de durée (24, 36, 48, 60 mois)
   - Calcul mathématique exact de la mensualité en temps réel
   - Bouton de validation transférant le dossier vers le rendez-vous d'essai
7. **Formulaire de Contact & Conciergerie** :
   - Validation des champs requis
   - Notification Toast de prise en charge sous 60 minutes
8. **Navigation & Responsive Design** :
   - 100% adapté aux écrans Desktop, Tablettes et Mobiles
   - Barre de navigation mobile discrète et ergonomique
   - Liens directs avec passage de paramètres URL (ex: `catalog.html?type=car&condition=Neuf`)

---

## 🔒 Zéro Dépendance Node.js / React

- Plus aucun `import React`, composant JSX, hook `useState`/`useEffect`.
- Code JavaScript vanilla modulaire, propre et lisible.
- Performance d'affichage instantanée dans n'importe quel navigateur moderne.
