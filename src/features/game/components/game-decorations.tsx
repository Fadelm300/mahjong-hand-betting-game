import Image from "next/image";

import crystalRipple from "@/assets/MahjongCrystalRipple.webp";
import looseTiles from "@/assets/MahjongLooseTiles.webp";
import centerStackArtwork from "@/assets/MahjongCenterStack.webp";
function CrystalCluster() {
  return (
    <Image
      src={crystalRipple}
      alt="MahjongCrystalRipple"
      loading="eager"
      unoptimized
      sizes="(max-width: 1000px) 220px, 250px"
      className="game-crystals"
      draggable={false}
    />
  );
}

export function GameDecorations() {
  return (
    <div className="game-decorations" aria-hidden="true">
      <Image
        src={looseTiles}
        alt="MahjongLooseTiles"
        unoptimized
        loading="eager"
        sizes="(max-width: 1000px) 170px, 195px"
        className="game-loose-tiles"
        draggable={false}
      />

      
      <Image
          src={centerStackArtwork}
          alt=""
          width={170}
          height={76}
          unoptimized
          loading="eager"
          className="game-center-stack-image"
          draggable={false}
          style={{
            position: "absolute",
            bottom: "20px",
            left: "50%",
            width: "170px",
            height: "auto",
            transform: "translateX(-50%)",
            filter: "drop-shadow(0 13px 12px rgb(52 66 48 / 22%))",
          }}
        />

      <CrystalCluster />
    </div>
  );
}