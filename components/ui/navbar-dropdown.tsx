"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import useClickOutside from "@/hook/useClickOutside";

interface Props {
  item: {
    name: string;
    link: string;
    children?: { name: string; link: string }[];
  };
  onClick?: () => void;
}

export default function NavbarDropdown({ item, onClick }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="flex items-center gap-1 cursor-pointer group"
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <span className="text-xl transition capitalize py-2 px-1 select-none group-hover:text-primary/80">
          {item.name}
        </span>

        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`transition-transform duration-300 group-hover:text-primary ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Desktop dropdown */}
      {open && (
        <div className="absolute left-0 mt-2 bg-white text-black shadow-lg rounded-lg p-2 min-w-50 z-50 hidden md:block">
          {item.children?.map((child, i) => (
            <Link
              key={i}
              href={child.link}
              onClick={() => {
                setOpen(false);
                onClick?.();
              }}
              className="block px-4 py-2 text-base hover:bg-primary hover:text-black rounded-md transition"
            >
              {child.name}
            </Link>
          ))}
        </div>
      )}

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="flex flex-col mt-2 pl-4 border-l-2 border-gray-200 ml-2">
              {item.children?.map((child, i) => (
                <Link
                  key={i}
                  href={child.link}
                  onClick={() => {
                    setOpen(false);
                    onClick?.();
                  }}
                  className="py-2 px-3 text-lg hover:bg-gray-100 hover:text-primary rounded-md transition"
                >
                  {child.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
