export type PlaceResult = {
  id: string;
  name: string;
  address: string;
  rating: number | null;
  reviewCount: number | null;
  website: string | null;
  phone: string | null;
  primaryType: string | null;
  mapsUrl: string;
};

export type Scores = {
  overall: number;
  search: number;
  maps: number;
  website: number;
  ai: number;
  grade: string;
};

export type Tier = "Essentials" | "Growth" | "Powerhouse";

export type WeakPoint = {
  weakPoint: string;
  impact: string;
  fix: string;
  tier: Tier;
};

export type ReportCopy = {
  headline: string;
  momentum: string;
  weakPoints: WeakPoint[];
};

export type LeadInput = {
  businessName: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  challenge?: string;
  placeId?: string;
};
