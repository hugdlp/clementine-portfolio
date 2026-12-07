import { Fragment, type ReactNode } from "react";
import { safeHref } from "@/lib/content";

/**
 * Mise en forme simple, utilisable dans tous les champs texte de l'admin :
 *
 *   **texte**            -> mis en valeur (doré)
 *   [libellé](https://…) -> lien
 *   https://…            -> lien automatique
 *   - élément            -> liste à puces (une ligne par puce)
 *   ligne vide           -> nouveau paragraphe
 *
 * Aucun HTML n'est interprété : impossible de casser la page en tapant du code.
 */

const INLINE =
  /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])/g;

function Inline({ text }: { text: string }) {
  const parts = text.split(INLINE);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={i} className="font-semibold text-[#f0d784]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const md = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        const href = safeHref(
          md ? md[2] : /^https?:\/\//.test(part) ? part : "",
        );
        if (href) {
          const external = /^https?:/.test(href);
          return (
            <a
              key={i}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="text-[#f0d784] underline underline-offset-2 hover:text-white break-words"
            >
              {md ? md[1] : part}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

const BULLET = /^\s*[-•*]\s+/;

export function RichText({
  text,
  className = "",
  paragraphClassName = "",
}: {
  text: string;
  className?: string;
  paragraphClassName?: string;
}) {
  if (!text?.trim()) return null;
  const blocks = text
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n\s*\n/);

  // Dans un bloc, les lignes « - … » consécutives forment une liste,
  // les autres lignes un paragraphe (retours à la ligne conservés).
  const rendered: ReactNode[] = [];
  blocks.forEach((block, i) => {
    const lines = block.split("\n").filter((l) => l.trim());
    let run: string[] = [];
    let isList = false;
    const flush = (key: string) => {
      if (!run.length) return;
      rendered.push(
        isList ? (
          <ul
            key={key}
            className="list-disc pl-5 space-y-1 marker:text-[#f0d784]"
          >
            {run.map((l, j) => (
              <li key={j}>
                <Inline text={l.replace(BULLET, "")} />
              </li>
            ))}
          </ul>
        ) : (
          <p key={key} className={paragraphClassName}>
            {run.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                <Inline text={l} />
              </Fragment>
            ))}
          </p>
        ),
      );
      run = [];
    };
    lines.forEach((line, j) => {
      const bullet = BULLET.test(line);
      if (run.length && bullet !== isList) flush(`${i}-${j}`);
      isList = bullet;
      run.push(line);
    });
    flush(`${i}-end`);
  });

  return <div className={`space-y-4 ${className}`}>{rendered}</div>;
}

/** Version sur une ligne (titres, puces, cartes) : gras + liens uniquement. */
export function InlineText({ text }: { text: string }) {
  if (!text) return null;
  return <Inline text={text} />;
}
