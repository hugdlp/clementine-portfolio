"use client";

import Image from "next/image";
import { RichText } from "./rich-text";

interface ObsessionCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
}

export default function ObsessionCard({
  title,
  category,
  description,
  image,
}: ObsessionCardProps) {
  return (
    <div className="flex gap-6 py-6 rounded-xl transition duration-300">
      {/* Image */}
      <div className="relative w-30 h-42.5 shrink-0 hover:scale-105 transition-transform duration-300">
        {image && (
          <Image
            src={image}
            alt={title}
            fill
            priority={false}
            sizes="120px"
            className="object-cover rounded-md"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between">
        <div>
          <h3 className="text-2xl text-primary font-semibold">{title}</h3>

          <p className="text-sm text-primary/70 mb-3">{category}</p>

          <RichText
            text={description}
            className="text-gray-300 text-sm leading-relaxed max-w-md"
          />
        </div>

        {/* <button className="mt-4 w-fit px-4 py-2 border border-primary text-primary rounded-md hover:bg-primary hover:text-black transition duration-300">
          Learn more
        </button> */}
      </div>
    </div>
  );
}
