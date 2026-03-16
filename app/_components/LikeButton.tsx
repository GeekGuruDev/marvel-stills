"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

interface LikeButtonProps {
  likes: number;
  isLiked: boolean;
  size?: "sm" | "lg";
}

const LikeButton: React.FC<LikeButtonProps> = ({
  likes,
  isLiked,
  size = "sm",
}) => {
  const [animate, setAnimate] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    setAnimate(true);
  };

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => setAnimate(false), 500);
      return () => clearTimeout(timer);
    }
  }, [animate]);

  return (
    <button
      onClick={handleClick}
      className={`group flex items-center gap-2 transition-transform focus:outline-none active:scale-95 ${size === "lg" ? "bg-marvel-gray/50 hover:bg-marvel-gray rounded-full border border-white/10 px-6 py-3" : ""}`}
      aria-label={isLiked ? "Unlike" : "Like"}
    >
      <div className={`relative ${animate ? "animate-bounce" : ""}`}>
        <Heart
          className={`transition-colors duration-300 ${size === "lg" ? "h-8 w-8" : "h-5 w-5"} ${isLiked ? "fill-marvel-red text-marvel-red" : "group-hover:text-marvel-red text-white"}`}
        />
        {animate && isLiked && (
          <span className="bg-marvel-red/30 absolute inset-0 animate-ping rounded-full"></span>
        )}
      </div>
      <span
        className={`font-display font-bold text-white tabular-nums ${size === "lg" ? "text-2xl" : "text-sm"}`}
      >
        {likes.toLocaleString()}
      </span>
    </button>
  );
};

export default LikeButton;
