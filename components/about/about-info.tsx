import { Heart } from "lucide-react";
import { RichText } from "../ui/rich-text";
import { profile } from "@/lib/content";

export const AboutInfo = () => {
  return (
    <div className="bg-[#1a1a1a] border-2 border-[#333] rounded-3xl p-8">
      <h3
        className="md:text-5xl text-4xl mb-6 text-transparent leading-tight"
        style={{
          WebkitTextStroke: "0.4px #a3a3a3", // couleur du contour
        }}
      >
        {profile.aboutTitle}
      </h3>
      <div className="space-y-4  md:text-lg text-[#f2f2f2] leading-relaxed">
        {profile.aboutParagraphs.map((paragraph, i) => (
          <RichText key={i} text={paragraph} />
        ))}
        {profile.openToWork && (
          <div className="pt-4 flex items-center gap-3 text-[#f0d784]">
            <Heart className="w-6 h-6 fill-current" aria-hidden="true" />
            <p className="">{profile.openToWorkText}</p>
          </div>
        )}
      </div>
    </div>
  );
};
