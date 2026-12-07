import { ExternalLink } from "lucide-react";
import { linkLabel, safeHref, videoEmbedUrl } from "@/lib/content";

/**
 * Vidéo YouTube / Vimeo intégrée. Si le lien n'est pas reconnu,
 * on affiche un simple bouton vers la vidéo plutôt que rien.
 */
export function VideoEmbed({
  url,
  title,
  className = "",
}: {
  url: string;
  title: string;
  className?: string;
}) {
  const embed = videoEmbedUrl(url);

  if (!embed) {
    const href = safeHref(url);
    if (!href) return null;
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2 border border-[#e4c46c] rounded-lg text-[#e4c46c] hover:bg-[#e4c46c] hover:text-black transition"
      >
        {linkLabel(href)}
        <ExternalLink size={16} aria-hidden="true" />
      </a>
    );
  }

  return (
    <div
      className={`relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-[#2a2a2a] ${className}`}
    >
      <iframe
        src={embed}
        title={title}
        className="absolute inset-0 w-full h-full"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
