import { GalleryPanels, type GalleryPanel } from "./gallery-panels";

// Photo heights: 300px (short) and 440px (tall); on screens up to 600px
// wide they shrink to 200px and 280px, as in the design's media query.
// (Tailwind's max-[601px] means "below 601px", i.e. 600px and narrower.)
const SHORT = "h-[300px] max-[601px]:h-[200px]";
const TALL = "h-[440px] max-[601px]:h-[280px]";

// Panels sit side by side from about 1050px wide and stack below that.
const WIDE = "(min-width: 1050px) 42vw, 90vw";
const HALF = "(min-width: 1050px) 21vw, 45vw";
const THIRD = "(min-width: 1050px) 14vw, 30vw";

const PANELS: GalleryPanel[] = [
  {
    badge: "INDOORS",
    label: "The studio",
    gridClassName: "grid-cols-2",
    photos: [
      {
        src: "/images/gallery-rower.jpg",
        alt: "Member on the rower with a coach in the studio",
        width: 1240,
        height: 827,
        tile: `col-span-2 ${SHORT}`,
        crop: "object-[center_40%]",
        sizes: WIDE,
      },
      {
        src: "/images/gallery-trx.jpg",
        alt: "Member doing a TRX row in the studio",
        width: 1240,
        height: 827,
        tile: TALL,
        crop: "object-[center_30%]",
        sizes: HALF,
      },
      {
        src: "/images/gallery-squat.jpg",
        alt: "Member squatting in the rack",
        width: 1024,
        height: 1365,
        tile: TALL,
        crop: "object-[center_40%]",
        sizes: HALF,
      },
    ],
  },
  {
    badge: "OUTDOORS",
    label: "At the park",
    gridClassName: "grid-cols-6",
    photos: [
      {
        src: "/images/gallery-group-park.jpg",
        alt: "Coach talking a group through bench dips at the park",
        width: 1240,
        height: 827,
        tile: `col-span-3 ${SHORT}`,
        crop: "object-[center_40%]",
        sizes: HALF,
      },
      {
        src: "/images/gallery-dusk.jpg",
        alt: "Evening outdoor session at the park",
        width: 1032,
        height: 774,
        tile: `col-span-3 ${SHORT}`,
        crop: "object-[center_50%]",
        sizes: HALF,
      },
      {
        src: "/images/gallery-skipping.jpg",
        alt: "Member skipping outdoors",
        width: 933,
        height: 1400,
        tile: `col-span-2 ${TALL}`,
        crop: "object-[center_30%]",
        sizes: THIRD,
      },
      {
        src: "/images/gallery-jump.jpg",
        alt: "Member doing jump training outdoors",
        width: 933,
        height: 1400,
        tile: `col-span-2 ${TALL}`,
        crop: "object-[center_25%]",
        sizes: THIRD,
      },
      {
        src: "/images/gallery-park-stretch.jpg",
        alt: "Member stretching at the park with a coach",
        width: 1121,
        height: 1400,
        tile: `col-span-2 ${TALL}`,
        crop: "object-[20%_40%]",
        sizes: THIRD,
      },
    ],
  },
];

export function Gallery() {
  return (
    <section
      aria-labelledby="gallery-title"
      className="bg-[#111111] px-[max(5vw,20px)] py-[72px] max-sm:py-14 font-inter leading-[normal] text-[#F5F3EE]"
    >
      <div className="mx-auto flex max-w-[1216px] flex-col gap-12">
        <div className="flex min-w-0 flex-col gap-5 max-sm:items-center max-sm:text-center">
          <div className="font-sans font-xwide text-[13px] font-bold tracking-[0.16em] text-volt">
            INSIDE ALTERN8
          </div>
          <h2
            id="gallery-title"
            className="font-sans text-[64px] font-extrabold leading-none tracking-[-0.035em] max-sm:text-[44px] max-sm:text-balance"
          >
            Train inside. <span className="text-volt">Or out.</span>
          </h2>
        </div>

        <GalleryPanels panels={PANELS} />
      </div>
    </section>
  );
}
