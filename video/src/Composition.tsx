import { Composition } from "remotion";
import { PromoVideo } from "./promo/PromoVideo";

export const Promo = () => {
  return (
    <Composition
      id="Promo"
      component={PromoVideo}
      durationInFrames={840}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
