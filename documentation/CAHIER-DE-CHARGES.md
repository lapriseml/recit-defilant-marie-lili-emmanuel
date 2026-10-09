# Cahier de charges : [Titre du récit]

**Équipe** : Marie-Lili Laprise, Emmanuel Ricard  
**Thème** : Conte sur Mandalorian  
**Storyboard Figma** : https://www.figma.com/design/SkeCOxVthmtzL6fiLvzQtx/Storyboard?node-id=2-280&t=8bxQquX5EAbtbXBs-1  

## 1. Le concept

Notre récit raconte l’histoire de Din Djarin, un chasseur de primes surnommé le Mandalorien, qui rencontre Grogu, un petit être mystérieux qu’il décide de protéger. Ensemble, ils vivent de nombreuses aventures dans la galaxie, affrontent des dangers et développent un lien très fort. À travers ce conte, le visiteur doit retenir l’importance de l’amitié, du courage, de la confiance et de la famille, même lorsqu’elle n’est pas liée par le sang. Ce récit s’adresse principalement aux enfants et aux amateurs de contes fantastiques et de science-fiction.

**En une phrase** : Les aventures et péripéties de Din Djarin et Grogu

## 2. Le storyboard

L’histoire commence lorsque le Mandalorien rencontre Grogu, un petit être magique qu’il décide de protéger et d’accompagner dans une grande aventure. Après avoir affronté de nombreux dangers et vaincu leurs ennemis, ils retrouvent enfin la paix. Dès lors, ils vécurent heureux ensemble jusqu’à la fin des temps, unis par une amitié plus forte que tout.

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | [Ex. La forêt s'éveille] | Rencontre de Din Djarin et Grogu | [Ex. Parallaxe des arbres au défilement] | [CSS au défilement] | [Ex. Image en calques, 3 plans] | [Prénom] |
| 2 | | Se font attaquer/Grogu sauve Din Djarin | | | | |
| 3 | | Grogu se fait kinapper | | | | |
| 4 | | Din Djarin fait appel à ses amis pour l'aider | | | | |
| 5 | | Din Djarin et ses amis vainquent les méchants | | | | |
| 6 | | Din Djarin sauve Grogu et trouvent la paix | | | | |
| 7 | | | | | | |
| 8 | | | | | | |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres [numéros] | [Prénom] | Contenu, intégration, animations |
| Chapitres [numéros] | [Prénom] | Contenu, intégration, animations |
| Média animable 1 : [format] | [Prénom] | Préparation et intégration |
| Média animable 2 : [format] | [Prénom] | Préparation et intégration |
| Composant Vue : [navigateur de chapitres ou barre de progression] | [Prénom] | |
| *Fetch* externe et dataviz | [Prénom] | |
| Chargement des chapitres (JSON) | [Prénom] | |
| Structure commune (HTML, CSS de base, mise en page) | [Ensemble ou Prénom] | |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [numéro]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| | | | | |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
|---|---|---|
| 23 oct. | | |
| 28 oct. | | |
| 4 nov. | | |
| 11 nov. | | |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]
