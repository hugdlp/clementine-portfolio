import { config, fields, singleton } from "@keystatic/core";

/**
 * Back-office du portfolio (Keystatic) : https://keystatic.com/docs
 *
 * - En local (`npm run dev`), l'admin est sur http://localhost:3000/keystatic
 *   et écrit directement les fichiers du dossier content/.
 * - En ligne, l'admin passe par GitHub : chaque enregistrement crée un commit
 *   dans le dépôt, puis Vercel redéploie le site (1 à 2 minutes).
 *   Seules les personnes ayant accès en écriture au dépôt peuvent se connecter.
 *
 * Le mode GitHub s'active en définissant NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO
 * ("proprietaire/nom-du-depot"). Voir BACKOFFICE.md.
 */
const githubRepo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as
  `${string}/${string}` | undefined;

// Chaque section a son propre dossier d'images : Keystatic y range et renomme
// les fichiers qu'il gère, sans toucher au reste de public/.
const IMAGE_HINT =
  "JPG, PNG, GIF (animés acceptés) ou WebP, idéalement moins de 5 Mo. Pas de HEIC (photos iPhone) : les convertir en JPG d'abord.";

const image = (
  label: string,
  folder: string,
  { required = true, description = IMAGE_HINT } = {},
) =>
  fields.image({
    label,
    description,
    directory: `public/content/${folder}`,
    publicPath: `/content/${folder}/`,
    validation: { isRequired: required },
  });

const FORMAT_HINT =
  "Mise en forme : **texte** = doré · [texte](https://…) = lien · une ligne « - … » = puce · ligne vide = nouveau paragraphe.";

const richText = (label: string, description?: string, required = false) =>
  fields.text({
    label,
    description: description ? `${description} ${FORMAT_HINT}` : FORMAT_HINT,
    multiline: true,
    validation: { isRequired: required },
  });

const videoUrl = (label: string) =>
  fields.text({
    label,
    description:
      "Lien YouTube ou Vimeo (copier l'adresse de la vidéo) : elle s'affiche directement sur la page.",
    validation: {
      isRequired: false,
      pattern: {
        regex: /^$|^https:\/\/\S+$/,
        message: "Doit être un lien commençant par https://",
      },
    },
  });

const requiredText = (label: string, description?: string) =>
  fields.text({ label, description, validation: { isRequired: true } });

const httpsUrl = (label: string) =>
  fields.url({ label, validation: { isRequired: true } });

export default config({
  storage: githubRepo
    ? { kind: "github", repo: githubRepo }
    : { kind: "local" },

  ui: {
    brand: { name: "Portfolio de Clémentine" },
    navigation: {
      Contenu: ["profile", "projects", "obsessions", "socials"],
      Réglages: ["site"],
    },
  },

  singletons: {
    profile: singleton({
      label: "Profil, À propos & Contact",
      path: "content/profile",
      format: { data: "json" },
      schema: {
        name: requiredText("Nom"),
        role: requiredText("Métier", "Affiché sous le nom (accueil)."),
        heroText: fields.text({
          label: "Phrase d'accroche (accueil)",
          description:
            "1 à 2 phrases sous votre nom : votre spécialité, ce qui vous rend unique.",
          multiline: true,
        }),
        aboutTitle: requiredText("Titre du bloc « About Me »"),
        aboutParagraphs: fields.array(richText("Paragraphe"), {
          label: "Paragraphes « About Me »",
          itemLabel: (props) => props.value.slice(0, 60) || "Paragraphe vide",
        }),
        openToWork: fields.checkbox({
          label: "Afficher « disponible »",
          defaultValue: true,
        }),
        openToWorkText: fields.text({
          label: "Texte de disponibilité",
          defaultValue: "I am currently open to work.",
        }),
        skills: fields.array(fields.text({ label: "Compétence" }), {
          label: "Compétences",
          itemLabel: (props) => props.value || "Compétence vide",
        }),
        cvFile: fields.file({
          label: "CV (fichier PDF)",
          description:
            "Envoyez votre CV ici. S'il y a un fichier, il est utilisé à la place du lien ci-dessous.",
          directory: "public/content/profile",
          publicPath: "/content/profile/",
        }),
        cvUrl: fields.url({
          label: "…ou lien vers le CV (Google Drive, site…)",
          description: "Laisser les deux vides pour masquer le bloc CV.",
        }),
        cvPreview: image("Aperçu du CV (image)", "profile", {
          required: false,
          description:
            "Capture de votre CV affichée dans la section About. Facultatif.",
        }),
        email: requiredText("Email"),
        phone: fields.text({
          label: "Téléphone",
          description: "Laisser vide pour ne pas l'afficher.",
        }),
        location: fields.text({ label: "Ville / pays" }),
        linkedinUrl: fields.url({ label: "Lien LinkedIn" }),
        linkedinLabel: fields.text({ label: "Nom affiché pour LinkedIn" }),
      },
    }),

    projects: singleton({
      label: "Projets",
      path: "content/projects",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            slug: fields.text({
              label: "Adresse de la page",
              description:
                "Fin de l'URL : /projects/… (minuscules, chiffres et tirets uniquement).",
              validation: {
                isRequired: true,
                pattern: {
                  regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                  message: "Uniquement minuscules, chiffres et tirets",
                },
              },
            }),
            published: fields.checkbox({
              label: "Publié",
              description:
                "Décocher pour masquer le projet du site sans le supprimer (brouillon).",
              defaultValue: true,
            }),
            title: requiredText("Titre"),
            cardDescription: fields.text({
              label: "Description courte (carte sur l'accueil)",
              description:
                "Une phrase d'accroche, affichée sur la carte du projet.",
              multiline: true,
            }),
            cardImage: image("Image de la carte (accueil)", "projects", {
              required: false,
              description: `Facultatif : sinon la grande image est utilisée. ${IMAGE_HINT}`,
            }),
            subtitle: fields.text({
              label: "Genres / tags",
              description:
                "Séparés par des tirets ou des virgules : « Runner – First Person – Competitive ».",
            }),
            heroMedia: image("Grande image en haut de la page", "projects"),
            videoUrl: videoUrl(
              "Bande-annonce / vidéo de gameplay (remplace la grande image en haut de page)",
            ),
            role: fields.text({
              label: "⭐ Mon rôle",
              description:
                "LE champ le plus lu par les recruteurs. Ex. « Game Designer – 3C & Signs & Feedback ». Affiché sur la carte et en haut de la page.",
            }),
            teamSize: fields.text({ label: "Taille de l'équipe" }),
            duration: fields.text({ label: "Durée" }),
            platform: fields.text({
              label: "Plateforme",
              description: "Ex. PC, Switch, VR, Plateau…",
            }),
            status: fields.text({
              label: "Statut",
              description:
                "Ex. « Sorti sur Steam », « Projet étudiant », « Game jam 48 h »…",
            }),
            tools: fields.array(fields.text({ label: "Outil" }), {
              label: "Outils & technologies",
              itemLabel: (props) => props.value || "Outil vide",
            }),
            playLinks: fields.array(
              fields.object({
                label: requiredText(
                  "Texte du bouton",
                  "Ex. « Play on itch.io », « Wishlist on Steam »",
                ),
                url: httpsUrl("Lien"),
              }),
              {
                label: "Boutons « Jouer / Voir le jeu »",
                description:
                  "Affichés en évidence en haut de la page. Un jeu jouable vaut plus que dix captures.",
                itemLabel: (props) => props.fields.label.value || "Bouton",
              },
            ),
            contributions: fields.array(
              fields.text({
                label: "Contribution",
                description:
                  "Une puce. **texte** = doré, [texte](https://…) = lien.",
                multiline: true,
              }),
              {
                label: "⭐ Mes contributions",
                description:
                  "3 à 6 puces concrètes, avec un verbe d'action : « Designed the 3C of 12 weapons », « Ran 5 playtests… ». Affichées en haut de la page.",
                itemLabel: (props) =>
                  props.value.slice(0, 60) || "Contribution vide",
              },
            ),
            description: richText(
              "Pitch / À propos du projet",
              "Le jeu en quelques phrases : concept, contexte (école, jam, studio…).",
              true,
            ),
            challenge: richText(
              "Le défi",
              "Le problème de design à résoudre / l'objectif. Laisser vide pour masquer.",
            ),
            outcome: richText(
              "Le résultat",
              "Ce que ça a donné : retours de playtests, chiffres, sortie, prix… Laisser vide pour masquer.",
            ),
            learnings: richText(
              "Ce que j'ai appris",
              "Laisser vide pour masquer.",
            ),
            sections: fields.array(
              fields.object({
                title: requiredText("Titre de la section"),
                kind: fields.text({
                  label: "Type de document",
                  description:
                    "Petite étiquette : « Spreadsheet », « UX Flowchart », « Level map », « Prototype »…",
                }),
                text: richText(
                  "Texte",
                  "Contexte → ce que j'ai fait → pourquoi. Quelques lignes suffisent.",
                ),
                videoUrl: videoUrl("Vidéo (YouTube / Vimeo)"),
                images: fields.array(image("Image", "projects"), {
                  label: "Images (carrousel, zoomables)",
                  itemLabel: (props) => props.value?.filename ?? "Image",
                }),
                links: fields.array(httpsUrl("Lien"), {
                  label: "Liens (Figma, Miro, Google Docs, itch.io…)",
                  description:
                    "Chaque lien devient un bouton, nommé automatiquement (« Open in Figma »…).",
                  itemLabel: (props) => props.value || "Lien vide",
                }),
                files: fields.array(
                  fields.file({
                    label: "Fichier",
                    directory: "public/content/projects",
                    publicPath: "/content/projects/",
                    validation: { isRequired: true },
                  }),
                  {
                    label: "Fichiers à télécharger (PDF…)",
                    itemLabel: (props) => props.value?.filename ?? "Fichier",
                  },
                ),
              }),
              {
                label: "Travail de design (sections)",
                itemLabel: (props) =>
                  props.fields.title.value || "Section sans titre",
              },
            ),
          }),
          {
            label: "Projets (dans l'ordre d'affichage)",
            itemLabel: (props) =>
              props.fields.title.value || "Projet sans titre",
          },
        ),
      },
    }),

    obsessions: singleton({
      label: "My Current Obsessions",
      path: "content/obsessions",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            title: requiredText("Titre"),
            category: requiredText("Catégorie"),
            description: richText("Description"),
            image: image("Image", "obsessions"),
          }),
          {
            label: "Obsessions",
            itemLabel: (props) => props.fields.title.value || "Sans titre",
          },
        ),
      },
    }),

    site: singleton({
      label: "Textes des sections & référencement",
      path: "content/site",
      format: { data: "json" },
      schema: {
        seoTitle: requiredText("Titre du site (onglet du navigateur, Google)"),
        seoDescription: fields.text({
          label: "Description pour Google et les partages (LinkedIn, Discord…)",
          description: "1 à 2 phrases, environ 150 caractères.",
          multiline: true,
        }),
        projectsTitle: requiredText("Accueil – titre de la section projets"),
        projectsIntro: fields.text({
          label: "Accueil – phrase sous le titre des projets",
          multiline: true,
        }),
        aboutSectionTitle: requiredText(
          "Accueil – titre de la section À propos",
        ),
        obsessionsTitle: requiredText(
          "Accueil – titre « My Current Obsessions »",
        ),
        ctaTitle: requiredText("Accueil – titre du bloc final"),
        ctaText: fields.text({
          label: "Accueil – texte du bloc final",
          multiline: true,
        }),
        ctaButton: requiredText("Accueil – bouton du bloc final"),
        contactTitle: requiredText("Contact – titre de la page"),
        contactIntro: fields.text({
          label: "Contact – phrase d'intro",
          multiline: true,
        }),
        contactFormTitle: requiredText("Contact – titre du formulaire"),
        contactInfoTitle: requiredText("Contact – titre des coordonnées"),
        contactInfoText: fields.text({
          label: "Contact – texte au-dessus des coordonnées",
          multiline: true,
        }),
      },
    }),

    socials: singleton({
      label: "Réseaux (pied de page)",
      path: "content/socials",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            label: requiredText("Nom (ex. LinkedIn)"),
            url: fields.text({
              label: "Lien",
              description: "https://… ou mailto:adresse@exemple.com",
              validation: {
                isRequired: true,
                pattern: {
                  regex: /^(https:\/\/|mailto:)\S+$/,
                  message: "Doit commencer par https:// ou mailto:",
                },
              },
            }),
            icon: image("Icône", "socials"),
          }),
          {
            label: "Réseaux",
            itemLabel: (props) => props.fields.label.value || "Sans nom",
          },
        ),
      },
    }),
  },
});
