"./StillCard";
import Link from "next/link";
import SectionWrapper from "./SectionWrapper";
import Gallery from "./Gallery";
import { getLatestStills } from "@/utils/data-service";

async function HomeGallery() {
  const stills = await getLatestStills();
  return (
    <SectionWrapper>
      <h2 className="oswald mb-8 text-center text-2xl font-bold text-white uppercase sm:text-left">
        Latest Stills
      </h2>
      <Gallery stills={stills || []} />
      <Link href="/stills" className="mt-12 block text-center">
        <button className="oswald hover:border-marvel-red rounded border-2 border-zinc-800 bg-transparent px-12 py-4 font-bold tracking-[0.2em] text-zinc-400 uppercase transition-all hover:text-white">
          View All
        </button>
      </Link>
    </SectionWrapper>
  );
}

export default HomeGallery;
