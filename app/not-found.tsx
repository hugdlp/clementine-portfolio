import Link from "next/link";
import { GameButton } from "@/components/ui/GameButton";

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-primary text-7xl md:text-9xl font-bold">404</p>
      <h1 className="text-2xl md:text-4xl text-white">Game Over: page not found</h1>
      <p className="text-[#f2f2f2]/60 max-w-md">
        This level doesn&apos;t exist. Head back to the start screen.
      </p>
      <Link href="/">
        <GameButton as="span" variant="gaming" size="large">
          Back to Home
        </GameButton>
      </Link>
    </section>
  );
}
