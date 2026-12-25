export interface Perfume {
  name: string;
  brand: string;
  price2ml: number;
  price6ml: number;
  price8ml: number;
  price30ml: number;
  retailPrice: number;
  inspiration: string;
  // Image paths (computed)
  bottleImage?: string;
  notesImage?: string;
  scentProfileImage?: string;
}
