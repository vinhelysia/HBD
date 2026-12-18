import { ASSETS } from '../config/partyConfig';
import { AmbientParticles } from './AmbientParticles';

export const SCENES = ['night', 'damask', 'collage'] as const;
type Scene = (typeof SCENES)[number];

export function SilverPalaceCanvas({ scene }: { scene: Scene }) {
  const { bgCollageEnhanced, bgDamaskEnhanced } = ASSETS.silverPalace;
  return (
    <div className="backdrop" aria-hidden="true">
      {scene === 'night' ? (
        <>
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet={`${import.meta.env.BASE_URL}assets/december-night-portrait.webp`} />
            <img src={`${import.meta.env.BASE_URL}assets/december-night.webp`} alt="" />
          </picture>
          <AmbientParticles />
        </>
      ) : (
        <img src={scene === 'collage' ? bgCollageEnhanced : bgDamaskEnhanced} alt="" />
      )}
    </div>
  );
}
