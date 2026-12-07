"use client";

import Link from "next/link";

interface Props {
  name: string;
  link: string;
  onClick?: () => void;
}

export default function NavbarLinkItem({ name, link, onClick }: Props) {
  return (
    <Link
      href={link}
      onClick={() => {
        if (link === "/#about") {
          setTimeout(() => {
            window.history.replaceState(null, "", "/");
          }, 800);
        }
        onClick?.();
      }}
      className="hover:text-primary/80 text-xl transition capitalize py-2 px-1 cursor-pointer select-none"
    >
      {name}
    </Link>
  );
}
