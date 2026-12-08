# Back-office du portfolio

Le contenu du site (textes, projets, images, réseaux…) se modifie depuis une
interface d'administration, **sans toucher au code** : <https://clementine-portfolio-rouge.vercel.app/keystatic>

Outil utilisé : [Keystatic](https://keystatic.com) (gratuit, open source).
Le contenu est stocké dans le dépôt GitHub du site :

| Ce qui s'édite dans l'admin              | Fichier                  |
| ---------------------------------------- | ------------------------ |
| Nom, accroche, À propos, compétences, CV, contact | `content/profile.json`   |
| Projets (cartes de l'accueil + pages détail) | `content/projects.json`  |
| My Current Obsessions                    | `content/obsessions.json`|
| Réseaux du pied de page                  | `content/socials.json`   |
| Titres des sections, textes du contact, référencement (Google / partage) | `content/site.json` |

Les images et PDF envoyés depuis l'admin sont rangés dans `public/content/`.
Keystatic les renomme lui-même (ex. `items/0/heroMedia.png`) : ne pas les
déplacer à la main.

Ce qui reste dans le code : la mise en page et le design. Tous les textes
visibles (y compris les titres « My Projects », « Ready to Level Up? »…) se
modifient dans **Réglages → Textes des sections & référencement**.

---

## Pour Clémentine : modifier le site

1. Aller sur `https://clementine-portfolio-rouge.vercel.app/keystatic` et se connecter avec GitHub.
2. Choisir une rubrique à gauche, modifier, puis cliquer sur **Save**.
3. Le site en ligne se met à jour tout seul en **1 à 2 minutes**.

La première ouverture de l'admin peut prendre une dizaine de secondes (il
charge le contenu depuis GitHub) : c'est normal, laisser la roue tourner.

### Mise en forme des textes

Dans tous les grands champs texte (À propos, pitch, contributions, sections…) :

| On tape                         | Résultat sur le site           |
| ------------------------------- | ------------------------------ |
| `**texte**`                     | texte mis en valeur (doré)     |
| `[mon GDD](https://…)`          | lien « mon GDD »               |
| `https://…` tout seul           | lien cliquable                 |
| `- élément` (une ligne par puce) | liste à puces                  |
| une ligne vide                  | nouveau paragraphe             |

Le HTML tapé dans l'admin est affiché tel quel : impossible de casser la page.

### Astuces

- **Publié** (case à cocher d'un projet) : décochée, le projet disparaît du
  site sans être supprimé. Pratique pour préparer un projet en brouillon.
- **Vidéo** : coller simplement le lien YouTube ou Vimeo de la page (pas besoin
  du code « intégrer »). Elle s'affiche en lecteur ; un autre lien devient un
  bouton.
- **Images** : PNG, JPG, WebP ou GIF. Les photos iPhone en **HEIC** ne
  s'affichent pas dans les navigateurs : les exporter en JPG avant.
- **CV** : envoyer le PDF dans « Profil » (champ fichier). L'aperçu est une
  image optionnelle ; sans aperçu, une carte simple avec bouton s'affiche.
- Laisser le téléphone (ou un autre champ de contact) vide le masque du site.
  Un bloc ou une section vide n'est jamais affiché.
- L'ordre des projets / obsessions / réseaux se change en glissant les ⠿.
- L'« Adresse de la page » d'un projet est la fin de son URL
  (`/projects/project-oasys`) : minuscules, chiffres et tirets. La changer
  casse les anciens liens partagés. Deux projets avec la même adresse ne
  bloquent rien (le second reçoit `-2`).
- Après une mise à jour, si une ancienne image s'affiche encore, faire
  Ctrl+F5 : le site change l'adresse des fichiers à chaque déploiement, le
  cache se vide de lui-même.
- Préférer des images de moins de 5 Mo : le site les redimensionne, mais
  l'envoi via GitHub est plus lent avec de gros fichiers.

### Bien remplir une page projet (ce que regardent les recruteurs)

Un recruteur passe souvent **moins d'une minute** sur un portfolio. Chaque page
projet suit donc le même ordre, pour qu'il trouve tout de suite *ce que vous
avez fait* :

1. **⭐ Mon rôle** : une ligne précise (« Game Designer – 3C & Signs & Feedback »),
   pas juste « Game Designer ». Affiché aussi sur la carte de l'accueil.
2. **Fiche** : équipe, durée, plateforme, statut (« Sorti sur Steam », « Projet
   étudiant »…), outils.
3. **Boutons « Jouer / Voir le jeu »** : Steam, itch.io, vidéo… Un jeu jouable
   vaut plus que dix captures.
4. **⭐ Mes contributions** : 3 à 6 puces concrètes avec un verbe d'action et,
   si possible, un chiffre (« Designed and balanced 12 weapons in a dynamic
   spreadsheet », « Ran 4 playtest sessions with 20 players »).
5. **Pitch, Le défi, Le résultat, Ce que j'ai appris** : le raisonnement,
   court. Un bloc vide n'est pas affiché.
6. **Travail de design** : chaque document (tableur, flowchart, carte, PDF…)
   avec une étiquette « Type de document » et 2-3 lignes de contexte :
   *quel problème → ce que j'ai fait → pourquoi*. Les images s'affichent en
   pleine largeur sans être recadrées, et les PDF sont lisibles directement
   sur la page.

Autres conseils qui reviennent chez les recruteurs :
- **Le projet le plus fort en premier** : il est mis en vedette (grande carte)
  sur l'accueil. L'ordre se change en glissant les projets.
- **3 à 5 projets soignés** valent mieux que 10 moyens.
- Rester cohérent : même structure et même langue (anglais) partout.

---

## Pour le développeur : mise en place (une seule fois)

### 1. Tester en local

```bash
npm install
npm run dev
```

Ouvrir <http://localhost:3000/keystatic>. Sans `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO`
dans `.env`, l'admin écrit directement dans les fichiers du projet. Avec cette
variable, il passe en mode GitHub et redirige vers `127.0.0.1` (autorisé dans
`next.config.ts`).

### 2. Mettre le site sur GitHub + Vercel

1. Créer un dépôt GitHub (privé ou public) et y pousser le projet.
2. L'importer dans Vercel, avec les variables d'environnement
   `NEXT_PUBLIC_SITE_URL` et `NEXT_PUBLIC_CONTACT_FORM_URL` (voir `.env.example`).

### 3. Activer le back-office en ligne (mode GitHub)

1. En local, ajouter dans `.env` :
   `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=proprietaire/nom-du-depot`
2. Relancer `npm run dev`, ouvrir <http://localhost:3000/keystatic> et suivre
   l'assistant **« Create GitHub App »**. Keystatic crée l'application GitHub
   et écrit 4 variables dans `.env` :
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
   `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
3. Installer l'application GitHub sur le dépôt (l'assistant le propose).
4. Dans les réglages de la GitHub App (github.com → Settings → Developer
   settings → GitHub Apps), ajouter l'URL de callback de production :
   `https://clementine-portfolio-rouge.vercel.app/api/keystatic/github/oauth/callback`
5. Copier ces 5 variables (`NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO` + les 4)
   dans Vercel → Settings → Environment Variables, puis redéployer.
6. Ajouter Clémentine comme **collaboratrice** du dépôt GitHub
   (Settings → Collaborators) : c'est ce qui lui donne accès à l'admin.

### Sécurité

- En production, `/keystatic` et `/api/keystatic` renvoient une 404 tant que
  le mode GitHub n'est pas configuré (le mode « local », qui écrit sur le
  disque du serveur, n'est jamais exposé en ligne).
- En mode GitHub, seules les personnes ayant un accès en écriture au dépôt
  peuvent se connecter ; chaque modification est un commit, donc tout est
  historisé et annulable.
- Ne jamais committer `.env` (déjà ignoré par git). `KEYSTATIC_GITHUB_CLIENT_SECRET`
  et `KEYSTATIC_SECRET` sont des secrets.
