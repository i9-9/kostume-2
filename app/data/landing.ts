import { getEshopBase } from "./countries";

export const LANDING_COLLECTION = "52ss27";

export const landingHref = (region: string) =>
  `${getEshopBase(region)}/${LANDING_COLLECTION}`;

export const landingWide = {
  title: "THIS IS KOSTÜME feat. Camila Peralta",
  desktop: {
    src: "/img/camila/wide-desktop.webp",
    width: 1920,
    height: 1269,
  },
  mobile: {
    src: "/img/camila/wide-mobile.webp",
    width: 1182,
    height: 1716,
  },
} as const;

export const landingCards = [
  {
    title: "Look 1",
    desktop: {
      src: "/img/camila/card-1-desktop.webp",
      width: 1415,
      height: 1870,
    },
    mobile: {
      src: "/img/camila/card-1-mobile.webp",
      width: 1182,
      height: 1716,
    },
  },
  {
    title: "Look 2",
    desktop: {
      src: "/img/camila/card-2-desktop.webp",
      width: 1416,
      height: 1870,
    },
    mobile: {
      src: "/img/camila/card-2-mobile.webp",
      width: 1183,
      height: 1716,
    },
  },
] as const;
