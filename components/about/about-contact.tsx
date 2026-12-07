import { motion } from "framer-motion";
import { profile, safeHref, telHref } from "@/lib/content";

export const AboutContact = () => {
  const linkedin = safeHref(profile.linkedinUrl);

  return (
    <motion.div
      whileHover={{ scale: 1.02, borderColor: "#f0d784" }}
      className="bg-linear-to-br from-[#1a1a1a] to-[#0d0d0d] border-2 border-[#f0d784] rounded-3xl p-6 space-y-4"
    >
      <h3 className=" text-xl text-white text-center mb-4">Quick Contact</h3>
      <div className="space-y-3 text-sm">
        {profile.phone && (
          <div>
            <p className=" text-[#8c8c8c]">Phone</p>
            <a
              href={telHref(profile.phone)}
              className=" text-white hover:underline"
            >
              {profile.phone}
            </a>
          </div>
        )}
        {profile.email && (
          <div>
            <p className=" text-[#8c8c8c]">Email</p>
            <a
              href={`mailto:${profile.email}`}
              className=" text-[#f0d784] hover:underline break-all"
            >
              {profile.email}
            </a>
          </div>
        )}
        {linkedin && (
          <div>
            <p className=" text-[#8c8c8c]">Linkedin</p>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className=" text-[#f0d784] hover:underline"
            >
              {profile.linkedinLabel || "LinkedIn"}
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
};
