"use client";
import { MOVIES } from "@/constants";
import { Shuffle } from "lucide-react";

function SurpiseButton() {
  const handleSurpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * MOVIES.length);
    const randomMovie = MOVIES[randomIndex];
    window.location.href = `/movies/${randomMovie.id};}`;
  };

  return (
    <button
      onClick={handleSurpriseMe}
      className="group border-marvel-red text-marvel-red hover:bg-marvel-red relative m-8 inline-flex items-center gap-3 rounded-sm border-2 bg-transparent px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:text-white"
    >
      <Shuffle className="h-4 w-4 transition-transform duration-500 group-hover:scale-x-[-1]" />
      Surprise Me
    </button>
  );
}

export default SurpiseButton;
