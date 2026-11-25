# Cahier de charges : [Titre du récit]

**Équipe** : Marie-Lili Laprise, Emmanuel Ricard  
**Thème** : Conte sur Mandalorian  
**Storyboard Figma** : https://www.figma.com/design/SkeCOxVthmtzL6fiLvzQtx/Storyboard?node-id=2-280&t=8bxQquX5EAbtbXBs-1  

## 1. Le concept

**En une phrase** : L'histoire de la saison 1 de Mandalorian & Grogu  

**Notre angle** : L'histoire respecte les moments clés de la saison, racontée en format d'un conte pour enfants.

**Notre identité visuelle** : les couleurs et typographies sont celles de Star Wars pour respecter l'identité de l'univers de Star Wars et les images sont générées dans un style "children book" pour respecter l'identité du conte pour enfants.
**En une phrase** : L'histoire de la saison 1 de Mandalorian & Grogu  

**Notre angle** : L'histoire respecte les moments clés de la saison, racontée en format d'un conte pour enfants.

**Notre identité visuelle** : les couleurs et typographies sont celles de Star Wars pour respecter l'identité de l'univers de Star Wars et les images sont générées dans un style "children book" pour respecter l'identité du conte pour enfants.

**Notre moment surprenant** : ?  

## 2. Le storyboard

L’histoire commence lorsque Din Djarin rencontre Grogu, un petit être magique qu’il décide de protéger et d’accompagner dans une grande aventure. Après avoir affronté de nombreux dangers et vaincu leurs ennemis, ils retrouvent enfin la paix. Dès lors, ils vécurent heureux ensemble jusqu’à la fin des temps, unis par une amitié plus forte que tout.

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 0 | STAR WARS | intro de Star Wars et vaisseau de Din change de planète | Animations au défilement | GSAP ScrollTrigger | Spritesheet | Marie-Lili |
| 1 | Une rencontre | Rencontre de Din Djarin et Grogu | Animations personnages au défilement | GSAP ScrollTrigger | Spritesheet | Marie-Lili |
| 2 | Un monstre | Se font attaquer/Grogu sauve Din Djarin | Animations personnages au défilement | GSAP ScrollTrigger | Spritesheet | Emmanuel |
| 3 | L'enlèvement | Grogu se fait kinapper | Animations personnages au défilement | GSAP ScrollTrigger | Spritesheet | Marie-Lili |
| 4 | SOS | Din Djarin fait appel à ses amis pour l'aider | Animations personnages au défilement | GSAP ScrollTrigger | Spritesheet | Emmanuel |
| 5 | La réunion | Din Djarin et ses amis vainquent les méchants | Animations personnages au défilement | GSAP ScrollTrigger | Spritesheet | Marie-Lili |
| 6 | Fin | Din Djarin sauve Grogu et trouvent la paix | Animations personnages au défilement | CSS au défilement | Images | Emmanuel |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 2-4-6 | Emmanuel | Contenu, intégration, animations |
<<<<<<< HEAD
| Chapitres 0-1-3-5 | Marie-Lili | Contenu, intégration, animations |
| Média animable 1 : Spritesheet Webp | Emmanuel | Préparation et intégration |
| Média animable 2 : Spritesheet Webp | Marie-Lili | Préparation et intégration |
| Composant Vue : barre de progression | Marie-Lili | `js/progression.js'` |
| Composant Vue : navigateur de chapitres | Emmanuel | `js/navigation.js` |
| Extension GSAP : SplitText, chapitre 6 | Emmanuel | L'effet et son intégration |
| *Fetch* externe et dataviz | Marie-Lili | |
| Chargement des chapitres (JSON) | Marie-Lili | |
| Structure commune (HTML, CSS de base, mise en page) | Marie-Lili | |
=======
| Chapitres 0-1-3-5 | Marie-Lili | Contenu, intégration, animations |
| Média animable 1 : Spritesheet Webp | Emmanuel | Préparation et intégration |
| Média animable 2 : Spritesheet Webp | Marie-Lili | Préparation et intégration |
| Composant Vue : barre de progression | Marie-Lili | `js/progression.js'` |
| Composant Vue : navigateur de chapitres | Emmanuel | `js/navigation.js` |
| Extension GSAP : SplitText, chapitre 6 | Emmanuel | L'effet et son intégration |
| *Fetch* externe et dataviz | Marie-Lili | |
| Chargement des chapitres (JSON) | Marie-Lili | |
| Structure commune (HTML, CSS de base, mise en page) | Marie-Lili | |
>>>>>>> ebbd78e (Update CAHIER-DE-CHARGES.md)

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
    "id": "intro",
    "number": 0,
    "title": "STAR WARS",
    "incharge": "Marie-Lili",
    "text": [
      "Il y a bien longtemps, dans une galaxie lointaine, très lointaine..."
    ],
    "content": {
      "covers": [
        {
          "id": "stars-intro"
        }
      ],
      "images": [
        {
          "class": "mandalore",
          "src": "./assets/images/intro/mandalore.webp",
          "alt": "Planète Mandalore"
        },
        {
          "class": "tatooine",
          "src": "./assets/images/intro/tatooine.webp",
          "alt": "Planète Tatooine"
        },
        {
          "class": "ship",
          "src": "./assets/images/intro/ship.webp",
          "alt": "Vaisseau"
        }
      ]
    }
    "id": "intro",
    "number": 0,
    "title": "STAR WARS",
    "incharge": "Marie-Lili",
    "text": [
      "Il y a bien longtemps, dans une galaxie lointaine, très lointaine..."
    ],
    "content": {
      "covers": [
        {
          "id": "stars-intro"
        }
      ],
      "images": [
        {
          "class": "mandalore",
          "src": "./assets/images/intro/mandalore.webp",
          "alt": "Planète Mandalore"
        },
        {
          "class": "tatooine",
          "src": "./assets/images/intro/tatooine.webp",
          "alt": "Planète Tatooine"
        },
        {
          "class": "ship",
          "src": "./assets/images/intro/ship.webp",
          "alt": "Vaisseau"
        }
      ]
    }
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : 6
- **Genre de données souhaitées** : la température heure par heure de Montréal
- **Ce qu'elles racontent dans le récit** : Le background changera selon la météo (pluie, soleil, neige) et il y aura des animations pour chaque météo
- **Pistes d'API, si vous en avez trouvé** : N/A

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
<<<<<<< HEAD
| Tous | Tous | IA (deepai.org) | WebP | Marie-Lili |
=======
| Tous | Tous | IA (deepai.org) | WebP | Marie-Lili |
>>>>>>> ebbd78e (Update CAHIER-DE-CHARGES.md)

Médias animables choisis :

Spritesheets, pour les chapitre 0-1-2-3-4-5

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : Nous voulons le ScrollTrigger pour le projet, car cela rajoutera de l'immersion au projet, tout en étant facile à comprendre pour les plus jeunes.
- **Vue.js (CDN)** : Progression et navigation car obligatoire
- **Hébergement** : Github Pages, car c'est le plus simple à utiliser et le seul que nous avons déjà perfectionné.
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : N/A

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
|---|---|---|
| 23 oct. | Marie-Lili | Emmanuel |
| 28 oct. | Marie-Lili | Emmanuel |
| 4 nov. | Marie-Lili | Emmanuel |
| 11 nov. | Marie-Lili | Emmanuel |

## 10. Les risques et le plan B

Si l'animation des scènes de combat prend trop de temps, nous allons simplifier l'animation, avec un effet d'apparition et de disparition. Si nos décors sont compliqués à générer dans notre esthétique, nous allons procéder à la réutilisation des mêmes décors.
