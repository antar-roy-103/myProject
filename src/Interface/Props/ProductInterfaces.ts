// interfaces/ProductInterfaces.ts

export interface ProductImage {
  uri?: string; // For remote images
  // For local require images (React Native)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  require?: any;
}

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface SizeOption {
  id: string;
  label: string;
  available: boolean;
}

export interface SimilarProduct {
  id: string;
  image: any; // require('../../assets/...') is type any in RN
  title: string;
  oldPrice: string;
  price: string;
  rating: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  time: string;
  text: string;
}

export interface ReviewSummary {
  average: number;
  totalRatings: number;
  totalReviews: number;
  list: Review[];
}

export interface DetailedProduct {
  id: string;
  code?: string;
  image: any;
  price: string;
  description: string;
  title: string;
  shipping?: string;
  images?: any[]; // Array of require()
  DetailedDescription?: string[];
  colors?: ColorOption[];
  sizes?: SizeOption[];
  offers?: string;
  guarantee?: string[];
  similarProducts?: SimilarProduct[];
  reviews?: ReviewSummary;
}

export interface BasicProduct {
  id: string;
  image: any;
  title: string;
  oldPrice?: string;
  price: string;
  description: string;
}

export interface ProductData {
  recentlyViewed: (DetailedProduct | BasicProduct)[];
  trending: BasicProduct[];
  fashionStories: BasicProduct[];
  popularDeals: BasicProduct[];
}
