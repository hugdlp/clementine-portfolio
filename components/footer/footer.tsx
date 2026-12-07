import { FooterData } from "@/data/FooterData";
import Image from "next/image";
import { profile, safeHref } from "@/lib/content";

export const Footer = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-6 bg-black  p-12">
      <div className=" h-full flex justify-center items-center ">
        {FooterData.map((project, index) => (
          <a
            key={index}
            href={safeHref(project.link)}
            aria-label={project.label}
            title={project.label}
            {...(project.link.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <Image
              height={14}
              width={14}
              src={project.image}
              alt=""
              className="w-auto h-auto object-cover inline-block mx-2 filter grayscale brightness-50 hover:scale-105 transition duration-300"
            />
          </a>
        ))}
      </div>
      <p className="text-center text-sm text-white/80">
        &copy; {new Date().getFullYear()} {profile.name} - {profile.role}.
      </p>
    </div>
  );
};
