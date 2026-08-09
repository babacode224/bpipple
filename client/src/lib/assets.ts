/* Stitch reference fidelity: this module centralizes the exact image assets extracted from the supplied archive. */

const storage = (name: string) => `/manus-storage/${name}`;

export const assets = {
  logo: storage("logo_cd7d17d2.png"),
  diningPasta: storage("asset-01_18e79560"),
  sharedLogoSource: storage("asset-02_9d53d7c2"),
  serviceEvents: storage("asset-03_d5bfbba9"),
  roomDeluxe: storage("asset-04_830823b9"),
  aboutStory: storage("asset-05_b14c610c"),
  pentDining: storage("asset-06_d57a6cf8"),
  weddingsHero: storage("asset-07_634b6249"),
  homeHero: storage("asset-08_0756508c"),
  weddingsTable: storage("asset-09_be2b1b05"),
  homeAmenities: storage("asset-10_389405bc"),
  roomStandard: storage("asset-11_ff330c9c"),
  diningChef: storage("asset-12_d00298b5"),
  servicesHero: storage("asset-13_e9d743cf"),
  servicesRestaurant: storage("asset-14_f5fb8b25"),
  homeRestaurant: storage("asset-15_c601c023"),
  pentMaster: storage("asset-16_2e02bc1e"),
  roomExecutive: storage("asset-17_54502c41"),
  pentHero: storage("asset-18_28d52272"),
  homePent: storage("asset-19_c0dd6d4c"),
  servicesDish: storage("asset-20_0800c414"),
  homeAbout: storage("asset-21_90fa30e1"),
  diningDessert: storage("asset-22_8865e29f"),
  roomsFeatured: storage("asset-23_e5c71230"),
  aboutHero: storage("asset-24_a454fca8"),
  diningHero: storage("asset-25_2ffe4252"),
  contactHero: storage("asset-26_e06d5be7"),
  serviceAccommodation: storage("asset-27_64522beb"),
  roomDoubleDeluxe: storage("asset-28_773349fd"),
  contactMap: storage("asset-29_330e55cb"),
  pentBathroom: storage("asset-30_69646e8e"),
  diningLocal: storage("asset-31_812d055c"),
} as const;

