import Image from "next/image";
import Link from "next/link";
import LikeButton from "./LikeButton";
import { Still } from "@/types";


export default function StillCard({ still }: { still: Still }) {
  return (
    <div className="group hover:border-marvel-gold/50 relative block aspect-[2.39/1] cursor-pointer break-inside-avoid overflow-hidden border border-white/5 transition-all duration-300">
      <Link href={`/stills/${still.id}`}>
        <Image
          src={still.imageUrl}
          alt={`Still #${still.id}`}
          fill
          // loading="lazy"
          className="object-cover transition-transform duration-800 group-hover:scale-105 group-hover:opacity-60"
        />
        {/* Cinema corner accents */}
        <div className="absolute top-2 left-2 h-4 w-4 border-t border-l border-white/50 opacity-0 transition-all group-hover:opacity-100"></div>
        <div className="absolute top-2 right-2 h-4 w-4 border-t border-r border-white/50 opacity-0 transition-all group-hover:opacity-100"></div>
        <div className="absolute bottom-2 left-2 h-4 w-4 border-b border-l border-white/50 opacity-0 transition-all group-hover:opacity-100"></div>
        <div className="absolute right-2 bottom-2 h-4 w-4 border-r border-b border-white/50 opacity-0 transition-all group-hover:opacity-100"></div>{" "}
      </Link>
      {/* Overlay */}
      <div className="group absolute bottom-3 left-[calc(50%-1.5rem)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="translate-y-4 rounded-full border border-white/10 bg-black/60 px-3 py-1 backdrop-blur-md transition-transform duration-300 group-hover:translate-y-0">
          <LikeButton likes={500} isLiked={false} />
        </div>
      </div>
    </div>
  );
}
