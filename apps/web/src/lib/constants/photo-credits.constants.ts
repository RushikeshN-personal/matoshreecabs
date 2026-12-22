// Cab photos come from Wikimedia Commons. CC BY and CC BY-SA require this credit
// to stay on the site while the photos are used.
export interface PhotoCredit {
  file: string;
  car: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
}

export const PHOTO_CREDITS_NOTE =
  "Resized, cropped at the edges and converted to WebP. Number plates digitally replaced. Modified photos are shared under the same licence as the original.";

export const PHOTO_CREDITS: PhotoCredit[] = [
  { file: "aura.webp", car: "Hyundai Aura", author: "RL GNZLZ", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", source: "https://commons.wikimedia.org/wiki/File:2022_Hyundai_Grand_i10_1.2_Value_Sedan.jpg" },
  { file: "swift_dzire.webp", car: "Maruti Suzuki Dzire", author: "Biswarup Ganguly", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", source: "https://commons.wikimedia.org/wiki/File:Maruti_Suzuki_Dzire_VXi_VVT_(front).JPG" },
  { file: "Ertiga.webp", car: "Suzuki Ertiga", author: "Ethan Llamas", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Suzuki_Ertiga_NC_FL_1.5_GLX_Hybrid_Snow_White_Pearl.jpg" },
  { file: "kia_carens.webp", car: "Kia Carens", author: "Kannada DriveSpark", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", source: "https://commons.wikimedia.org/wiki/File:2022_Kia_Carens_1.4_Luxury_Plus_(India)_front_view_02.jpg" },
  { file: "Toyota_Rumion.webp", car: "Toyota Rumion", author: "عالم السيارات", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", source: "https://commons.wikimedia.org/wiki/File:2022_Toyota_Rumion_Active_(Egypt)_front_view_04.png" },
  { file: "innova.webp", car: "Toyota Innova Crysta", author: "Premnath Kudva", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Toyota_Innova_Crysta_2.4_Z_front_right.jpg" },
  { file: "suv.webp", car: "Hyundai Creta", author: "Dairokkan9", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:2021_Hyundai_Creta_SX(O)_CRDi_(India)_front_view.jpg" },
  { file: "kia_ev.webp", car: "Kia EV6", author: "DieselFordMondeo", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:2022_Kia_EV6_Air_Long_Range_2WD_(Front).jpg" },
  { file: "sedan.webp", car: "Honda City", author: "Automachi", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", source: "https://commons.wikimedia.org/wiki/File:2020_Honda_City_e_HEV_RS_front_view_(Malaysia)_01.png" },
];
