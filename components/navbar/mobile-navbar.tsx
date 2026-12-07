"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import NavbarLinks from "../ui/navbar-links";
import { GameButton } from "../ui/GameButton";
import { Menu, X } from "lucide-react";

interface MobileNavbarProps {
  items: { name: string; link: string }[];
}

const MobileNavbar: React.FC<MobileNavbarProps> = ({ items }) => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  // Empêche la page de défiler derrière le menu ouvert, et ferme avec Échap
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Mobile Navbar */}
      <div className="md:hidden rounded-full p-5 flex w-full h-20 justify-between items-center">
        {/* Logo */}
        <Link href={"/"} className="flex gap-2" aria-label="Home">
          <Image
            src="/Ellipse.svg"
            alt=""
            width={32}
            height={32}
            className="w-8 h-8"
            loading="eager"
          />
          <p className="capitalize font-extralight text-2xl leading-normal">
            CB
          </p>
        </Link>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main navigation"
          className="flex flex-col justify-center items-center fixed gap-8 inset-0 w-full min-h-screen bg-black text-white z-40"
        >
          <NavbarLinks items={items} onClick={toggleMenu} />
          <Link href="/contact" onClick={toggleMenu}>
            <GameButton as="span" variant="rounded" size="large">
              Contact Me
            </GameButton>
          </Link>
        </nav>
      )}

      {/* Hamburger / Close Icon */}
      <button
        type="button"
        className="absolute md:hidden text-3xl cursor-pointer z-50 top-6.5 right-9"
        onClick={toggleMenu}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        {open ? (
          <X size={28} className="text-white" aria-hidden="true" />
        ) : (
          <Menu size={28} className="text-white" aria-hidden="true" />
        )}
      </button>
    </>
  );
};

export default MobileNavbar;
