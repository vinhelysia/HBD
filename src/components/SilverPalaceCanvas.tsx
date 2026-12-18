import small from '../../public/assets/silver-palace/damask-arches-960.webp';
import medium from '../../public/assets/silver-palace/damask-arches-1600.webp';
import large from '../../public/assets/silver-palace/damask-arches-2400.webp';

// The same crop of Vinh's artwork appears on the cover and the open letter.
export function SilverPalaceCanvas() {
  return (
    <div className="night-window">
      <img
        className="damask"
        alt=""
        width={1600}
        height={1400}
        sizes="(max-width: 740px) min(123vw, 70svh, 761px), (max-aspect-ratio: 4/5) 761px, min(66vw, 126svh, 1188px)"
        srcSet={`${small} 960w, ${medium} 1600w, ${large} 2400w`}
        src={medium}
      />
      {/* Coordinates follow the source crop, keeping the lights behind the mullions. */}
      <svg className="night-sky" viewBox="0 0 704 616" aria-hidden="true">
        <defs>
          <clipPath id="sky-panes">
            <path d="M129 383V223a52 52 0 0 1 104 0v160ZM243 383V223a52 52 0 0 1 104 0v160ZM356 333V223a51.5 51.5 0 0 1 103 0v110Z" />
          </clipPath>
          <linearGradient id="starlight">
            <stop stopColor="#fff4d1" />
            <stop offset="1" stopColor="#fff4d1" stopOpacity="0" />
          </linearGradient>
          <g id="glint">
            <circle r="5" opacity=".13" />
            <path d="M0-8Q.5-.7 6 0Q.5.7 0 8Q-.5.7-6 0Q-.5-.7 0-8" />
          </g>
        </defs>
        <g clipPath="url(#sky-panes)" fill="#ffe6a9">
          <g className="starlit">
            <use href="#glint" x="155" y="258" />
            <circle cx="309" cy="236" r="1.4" />
            <circle cx="209" cy="348" r="1" />
          </g>
          <g className="starlit" fill="#fffbec">
            <use href="#glint" x="293" y="206" />
            <circle cx="159" cy="317" r="1" />
            <circle cx="374" cy="292" r="1.6" />
          </g>
          <g className="starlit">
            <use href="#glint" x="378" y="228" />
            <circle cx="218" cy="232" r="1.5" />
            <circle cx="264" cy="305" r="1" />
          </g>
          <g className="shooting-star">
            <path fill="url(#starlight)" d="M0 -1 99 -48 0 1Z" />
            <circle r="1.6" fill="white" />
          </g>
        </g>
      </svg>
    </div>
  );
}
