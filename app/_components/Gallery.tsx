import { Still } from "@/types";
import StillCard from "./StillCard";

function Gallery({ stills }: { stills: Still[] }) {
  return (
    <div className="columns-1 gap-1 space-y-1 md:columns-2 xl:columns-3">
      {stills?.map((still) => {
        return <StillCard key={still.id} still={still} />;
      })}
    </div>
  );
}

export default Gallery;
