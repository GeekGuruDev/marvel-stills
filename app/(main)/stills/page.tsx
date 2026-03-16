import Gallery from "@/app/_components/Gallery";
import SectionWrapper from "../../_components/SectionWrapper";
import { getAllStills } from "@/utils/data-service";

export default async function Page() {
  const stills = await getAllStills();
  return (
    <SectionWrapper>
      <Gallery stills={stills || []} />
      <p className="my-8 text-center text-zinc-500">
        No more stills available.
      </p>
    </SectionWrapper>
  );
}
