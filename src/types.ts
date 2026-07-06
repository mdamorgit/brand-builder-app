export interface BrandMediumData {
  imagePrompt: string;
  headline: string;
  subtext: string;
  aesthetic: string;
  prompt: string;
  image: string | null;
}

export interface BrandData {
  brandTagline: string;
  brandPalette: string[];
  billboard: BrandMediumData;
  newspaper: BrandMediumData;
  socialPost: BrandMediumData;
}

export interface GenerationRequest {
  productName: string;
  productDesc: string;
  targetAudience?: string;
  coreColors?: string;
}
