import Image from "next/image";
import SurpriseButton from "./SurpriseButton";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://picsum.photos/id/18/1920/1080"
          fill
          className="scale-105 object-cover opacity-40 blur-sm"
          alt="Hero Image"
        />
        <div className="from-marvel-black/20 via-marvel-black/80 to-marvel-black absolute inset-0 bg-linear-to-b"></div>
      </div>
      <div className="relative m-auto flex max-w-6xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <div className="marvel-gradient my-8 -skew-x-12 transform px-6 py-2">
          <h2 className="oswald skew-x-12 text-lg font-bold tracking-widest text-white uppercase md:text-xl">
            The Multiverse Gallery
          </h2>
        </div>
        <h1 className="oswald mb-6 text-7xl leading-none font-bold tracking-tighter text-white uppercase md:text-8xl">
          Cinematic <span className="text-marvel-red">Mastery</span>
        </h1>
        <p className="max-w-2xl text-lg font-light tracking-wide text-zinc-400 uppercase md:text-xl">
          Test your knowledge of the Marvel Movies. <br />
          Identify the film from a single frame.
        </p>
        <SurpriseButton />
      </div>
    </section>
  );
}
export default Hero;
