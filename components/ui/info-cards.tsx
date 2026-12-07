import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface InfoCardProps {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
}

/* Info Card */
export function InfoCard({ label, value, icon }: InfoCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, borderColor: "#f0d784" }}
      className="bg-[#151515] border border-[#2a2a2a] rounded-xl p-5 w-full h-full shadow-md"
    >
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-linear-to-br from-yellow-500/40 to-yellow-700/30 mb-4 text-primary">
        {icon}
      </div>

      <p className="text-gray-400 text-sm">{label}</p>
      <p className="text-white font-medium">{value}</p>
    </motion.div>
  );
}
