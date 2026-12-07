import { projects } from "@/lib/content";

interface NavItem {
  id: number;
  name: string;
  link: string;
  children?: { id: number; name: string; link: string }[];
}

// Le sous-menu « My Projects » suit automatiquement la liste des projets
// (et disparaît s'il n'y a aucun projet publié).
export const NavbarData: NavItem[] = [
  { id: 3, name: "Home", link: "/" },
  { id: 1, name: "About", link: "/#about" },
  ...(projects.length > 0
    ? [
        {
          id: 2,
          name: "My Projects",
          link: "/#projects",
          children: projects.map((p, i) => ({
            id: i + 1,
            name: p.title,
            link: `/projects/${p.slug}`,
          })),
        },
      ]
    : []),
];
