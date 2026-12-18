import small from '../../public/assets/silver-palace/damask-arches-960.webp';
import medium from '../../public/assets/silver-palace/damask-arches-1600.webp';
import large from '../../public/assets/silver-palace/damask-arches-2400.webp';

// The same crop of Vinh's artwork appears on the cover and the open letter.
export function SilverPalaceCanvas() {
  return (
    <img
      className="damask"
      alt=""
      width={1600}
      height={1400}
      sizes="(max-width: 740px) min(123vw, 70svh, 761px), (max-aspect-ratio: 4/5) 761px, min(66vw, 126svh, 1188px)"
      srcSet={`${small} 960w, ${medium} 1600w, ${large} 2400w`}
      src={medium}
    />
  );
}
