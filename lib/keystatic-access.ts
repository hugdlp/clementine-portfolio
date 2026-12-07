// En production, le back-office n'est disponible qu'en mode GitHub
// (connexion obligatoire avec un compte ayant accès au dépôt).
// Le mode "local" écrit directement sur le disque du serveur : il ne doit
// jamais être exposé en ligne.
export const isKeystaticEnabled =
  process.env.NODE_ENV === "development" ||
  !!process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO;
