# SmartStage

Application Web Full Stack de consultation et de gestion des offres de stage.

## Informations du projet

- **Établissement :** EST Béni Mellal
- **Filière :** Bachelor 2IADS
- **Module :** M117 - Architecture Web pour IA
- **Étudiante :** Bayouda Maryam
- **Projet :** SmartStage

## 1. Présentation

SmartStage est une application Web permettant de consulter et de gérer des offres de stage.

L'application permet de :
- Afficher la liste des offres de stage.
- Consulter les détails d'une offre.
- Rechercher une offre par titre.
- Filtrer les offres par ville.
- Ajouter une nouvelle offre.
- Modifier une offre existante.
- Supprimer une offre avec confirmation.

## 2. Technologies utilisées

### Frontend
- React
- Vite
- Tailwind CSS v4
- JavaScript

### Backend
- Node.js 22 LTS
- NestJS 11
- TypeScript
- pnpm 10

### Base de données
- MySQL
- XAMPP
- Prisma 6

## 3. Architecture du projet

L'application suit une architecture séparant le frontend, le backend et la base de données.

```mermaid
flowchart TD
    A[React - Frontend] -->|Requêtes HTTP / JSON| B[StagesController]
    B --> C[StagesService]
    C --> D[PrismaService]
    D --> E[(MySQL - smartstage)]
    E --> D
    D --> C
    C --> B
    B --> A
```

## 4. Prérequis

Avant d'installer le projet, il faut disposer de :

- Node.js 22 LTS
- pnpm 10
- XAMPP avec MySQL
- Git
- Un navigateur Web

## 5. Installation et lancement

### A. Récupérer le projet

```bash
git clone https://github.com/maryum587/smartstage.git   
cd smartstage
```

### B. Préparer la base de données

1. Démarrer MySQL dans XAMPP.
2. Ouvrir phpMyAdmin.
3. Créer une base de données vide nommée `smartstage`.
4. Ne pas créer les tables manuellement : elles seront créées par les migrations Prisma.

### C. Configurer et lancer le backend

Ouvrir un terminal dans le dossier `backend` :

```bash
cd backend
pnpm install
```

Créer le fichier `.env` à partir du fichier d'exemple :

```powershell
Copy-Item .env.example .env
```

Modifier ensuite `.env` avec les informations de connexion MySQL de la machine.

Générer le client Prisma :

```bash
pnpm exec prisma generate
```

Appliquer les migrations :

```bash
pnpm exec prisma migrate deploy
```

Après la création de la table `stages`, ajouter les données :
Dans phpMyAdmin, sélectionner la base `smartstage`, ouvrir l'onglet **SQL** (ou **Insérer**) et exécuter la requête suivante pour ajouter les 5 offres de démonstration :

```sql
INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
('Data Analyst', 'OCP', 'Khouribga', 'Data Science', '3 mois', 'Analyse des données de production, création de tableaux de bord décisionnels et automatisation des rapports statistiques.'),
('Assistant en Finance', 'Attijariwafa bank', 'Casablanca', 'Finance et Comptabilité', '2 mois', 'Participation au suivi budgétaire, analyse financière des dossiers clients et contrôle comptable quotidien.'),
('Technicien en Maintenance', 'Renault Group', 'Tanger', 'Industrie Automobile', '3 mois', 'Maintenance préventive et corrective des équipements industriels automatisés sur la ligne d assemblage.'),
('Assistant Administratif', 'Akdital', 'Casablanca', 'Santé et Administration', '2 mois', 'Gestion administrative des dossiers patients, coordination avec les services médicaux et suivi logistique.'),
('Développeur Web', 'Maroc Telecom', 'Rabat', 'Informatique', '3 mois', 'Conception et développement d applications web modernes avec React et intégration d API REST.');
```

Lancer le backend :

```bash
pnpm run start:dev
```

Le backend est accessible à l'adresse :

`http://localhost:3000`

### D. Installer et lancer le frontend

Ouvrir un deuxième terminal dans le dossier `frontend` :

```bash
cd frontend
pnpm install
pnpm run dev
```

Le frontend est accessible habituellement à l'adresse :

`http://localhost:5173`

## 6. Routes de l'API REST

| Méthode | Route | Description |
|---|---|---|
| GET | `/stages` | Récupérer toutes les offres |
| GET | `/stages/:id` | Récupérer une offre par son identifiant |
| GET | `/stages/ville/:ville` | Filtrer les offres par ville |
| POST | `/stages` | Ajouter une offre |
| PATCH | `/stages/:id` | Modifier une offre |
| DELETE | `/stages/:id` | Supprimer une offre |

Les routes ont été testées avec Postman.

## 7. Base de données et Prisma

La base de données utilisée est `smartstage`.

La table `stages` est définie à partir du modèle `Stage` dans le fichier `backend/prisma/schema.prisma`.

Les migrations Prisma sont conservées dans :

`backend/prisma/migrations/`

Elles permettent de créer la structure de la base de données.

### Base de données MySQL (phpMyAdmin)

![Table stages dans phpMyAdmin](docs/screenshots/phpmyadmin.png)


## 8. Captures de l'application

### Liste des offres

![Liste des offres](docs/screenshots/accueil.png)

### Détails d'une offre

![Détails d'une offre](docs/screenshots/details.png)

### Formulaire d'ajout

![Formulaire d'ajout](docs/screenshots/ajout.png)

### Recherche et filtrage

![Recherche et filtrage](docs/screenshots/filtrage.png)

## 9. Captures des tests API

Les captures des tests réalisés avec Postman sont disponibles dans :

`docs/screenshots/api/`

Elles présentent notamment les opérations GET, POST, PATCH et DELETE, ainsi que le test d'une offre inexistante.

